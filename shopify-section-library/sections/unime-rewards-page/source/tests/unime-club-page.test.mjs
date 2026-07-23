import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const sectionNames = [
  'unime-club-hero',
  'unime-club-how-it-works',
  'unime-club-program-overview',
  'unime-club-member-benefits',
  'unime-club-referral',
  'unime-club-faq',
  'unime-club-final-cta',
];

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

const parseSchema = (source, filename) => {
  const matches = [...source.matchAll(/{% schema %}([\s\S]*?){% endschema %}/g)];
  assert.equal(matches.length, 1, `${filename} must contain exactly one schema`);
  return JSON.parse(matches[0][1]);
};

for (const sectionName of sectionNames) {
  test(`${sectionName} is an independent valid section`, async () => {
    const filename = `sections/${sectionName}.liquid`;
    const source = await read(filename);
    const schema = parseSchema(source, filename);

    assert.match(source, /class="[^"]*unime-club-/, `${filename} needs a scoped root class`);
    assert.ok(Array.isArray(schema.presets) && schema.presets.length > 0, `${filename} needs a preset`);
    assert.doesNotMatch(source, /data-lion(?:-integrated-page|-account)|loyaltylion/i);
  });
}

test('only the hero owns the page h1', async () => {
  const sources = await Promise.all(sectionNames.map((name) => read(`sections/${name}.liquid`)));
  const h1Counts = sources.map((source) => (source.match(/<h1\b/g) ?? []).length);

  assert.equal(h1Counts[0], 1);
  assert.deepEqual(h1Counts.slice(1), [0, 0, 0, 0, 0, 0]);
});

test('faq uses native disclosure controls', async () => {
  const source = await read('sections/unime-club-faq.liquid');

  assert.match(source, /<details\b/);
  assert.match(source, /<summary\b/);
  assert.match(source, /block\.shopify_attributes/);
});

test('image sections guard rendering when image settings are blank', async () => {
  const imageSections = [
    'unime-club-hero',
    'unime-club-how-it-works',
    'unime-club-member-benefits',
    'unime-club-referral',
  ];

  for (const sectionName of imageSections) {
    const source = await read(`sections/${sectionName}.liquid`);
    assert.match(source, /!= blank[\s\S]*image_tag/, `${sectionName} must guard image output`);
    assert.doesNotMatch(source, /placeholder_svg_tag|<img[^>]+src=""/);
  }
});

test('public sections contain no customer-specific loyalty implementation', async () => {
  const sources = await Promise.all(sectionNames.map((name) => read(`sections/${name}.liquid`)));
  const combined = sources.join('\n');

  assert.doesNotMatch(combined, /data-lion(?:-integrated-page|-account)|lion\.init|points_balance|referral_url/i);
  assert.doesNotMatch(combined, /routes\.account_register_url/);
});

test('page template composes all sections in the approved order', async () => {
  const template = JSON.parse(await read('templates/page.unime-club.json'));
  const orderedTypes = template.order.map((id) => template.sections[id].type);

  assert.deepEqual(orderedTypes, sectionNames);
});

test('Shopify CLI uploads the Unime Club page template', async () => {
  const shopifyIgnore = await read('.shopifyignore');

  assert.match(shopifyIgnore, /^!templates\/page\.unime-club\.json$/m);
});

test('rewards page uses editorial display type with script reserved for the hero accent', async () => {
  const sources = await Promise.all(sectionNames.map((name) => read(`sections/${name}.liquid`)));
  const headingSelectors = [
    '.unime-club-hero__heading',
    '.unime-club-how__heading',
    '.unime-club-program__heading',
    '.unime-club-benefits__heading',
    '.unime-club-referral__heading',
    '.unime-club-faq__heading',
    '.unime-club-final__heading',
  ];

  for (const [index, selector] of headingSelectors.entries()) {
    const escapedSelector = selector.replaceAll('.', '\\.');
    assert.match(
      sources[index],
      new RegExp(`${escapedSelector}\\s*\\{[^}]*font-family:\\s*['"]Playfair Display['"]`, 's'),
      `${selector} uses Playfair Display`
    );
  }

  assert.match(
    sources[0],
    /\.unime-club-hero__subheading\s*\{[^}]*font-family:\s*['"]Pinyon Script['"]/s,
    'the hero subheading uses the approved script accent'
  );
});

test('hero and referral create responsive fades between copy and photography', async () => {
  const hero = await read('sections/unime-club-hero.liquid');
  const referral = await read('sections/unime-club-referral.liquid');

  assert.match(hero, /\.unime-club-hero__media::before\s*\{/);
  assert.match(hero, /linear-gradient\(to right/);
  assert.match(hero, /linear-gradient\(to bottom/);
  assert.match(referral, /\.unime-club-referral__media::before\s*\{/);
  assert.match(referral, /linear-gradient\(to right/);
  assert.match(referral, /linear-gradient\(to bottom/);
});

test('image-free hero clears the transparent desktop header', async () => {
  const hero = await read('sections/unime-club-hero.liquid');

  assert.match(
    hero,
    /\.unime-club-hero--no-image \.unime-club-hero__content\s*\{[^}]*padding-top:/s
  );
});

test('final CTA supports one optional mirrored lace image without broken output', async () => {
  const source = await read('sections/unime-club-final-cta.liquid');
  const schema = parseSchema(source, 'sections/unime-club-final-cta.liquid');
  const laceSetting = schema.settings.find((setting) => setting.id === 'lace_image');

  assert.equal(laceSetting?.type, 'image_picker');
  assert.match(source, /if lace_image != blank[\s\S]*image_tag/);
  assert.match(source, /unime-club-final__lace--left/);
  assert.match(source, /unime-club-final__lace--right/);
  assert.match(source, /aria-hidden="true"/);
  assert.doesNotMatch(source, /placeholder_svg_tag|<img[^>]+src=""/);
});
