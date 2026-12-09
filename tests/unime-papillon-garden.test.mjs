import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const readBuffer = async (path) => {
  try {
    return await readFile(new URL(`../${path}`, import.meta.url));
  } catch (error) {
    if (error?.code === 'ENOENT') return Buffer.from('');
    throw error;
  }
};

const read = async (path) => (await readBuffer(path)).toString('utf8');
const sha256 = async (path) => createHash('sha256').update(await readBuffer(path)).digest('hex');

test('original Buttons Full Img stays unchanged apart from accessible hotspot names', async () => {
  const source = await read('sections/section-buttons-full-img.liquid');
  const originalHotspot = '<div class="button-circle js-toggle-btn" role="button" tabindex="0" aria-expanded="false">';
  const normalizedSource = source.replace(
    /<div\s+class="button-circle js-toggle-btn"[\s\S]*?>/,
    originalHotspot
  );
  assert.equal(
    createHash('sha256').update(normalizedSource).digest('hex'),
    '124825c99f4a58ccec42c88f19150749556c8cc6bde6b4bb4737e77d31735092'
  );
  assert.equal(
    await sha256('src/scss/entry/section-buttons-full-img.scss'),
    'e3482b0e17d3cb5e0bbf8ff89c9f55a9c3749027726be54fdeeed02b4acd2c98'
  );
  assert.equal(
    await sha256('assets/section-buttons-full-img.autostyle.css'),
    '182c5370fb27e42dfe7be20f27b6625cc88b14cbcdbe7c085612b509f36365e8'
  );
});

test('Papillon Garden is an independent responsive image section', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');

  assert.match(source, /unime-papillon-garden\.css/);
  assert.match(source, /class="unime-papillon-garden/);
  assert.match(source, /desktop_background_image/);
  assert.match(source, /mobile_background_image/);
  assert.match(source, /desktop_text_art/);
  assert.match(source, /mobile_text_art/);
  assert.match(source, /<picture/);
  assert.match(source, /media="\(max-width: 749px\)"/);
  assert.match(source, /image_url:/);
  assert.match(source, /image_tag:/);
  assert.doesNotMatch(source, /section-buttons-full-img/);
});

test('campaign meaning stays accessible while decorative text art is ignored', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');

  assert.match(source, /Papillon Garden/);
  assert.match(source, /A dreamy butterfly garden\. Handmade beauty for your fingertips\./);
  assert.match(source, /class="visually-hidden"/);
  assert.match(source, /alt:\s*''/);
  assert.match(source, /aria-hidden="true"/);
});

test('CTA remains a real accessible link with independently animated marks', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');
  const css = await read('assets/unime-papillon-garden.css');

  assert.match(source, /<a[\s\S]*class="unime-papillon-garden__cta"/);
  assert.match(source, /href="{{ cta_link }}"/);
  assert.match(source, /cta_accessible_label\s*\|\s*default:\s*cta_label\s*\|\s*escape/);
  assert.equal((source.match(/class="unime-papillon-garden__cta-mark/g) ?? []).length, 2);
  assert.match(css, /\.unime-papillon-garden__cta:is\(:hover,\s*:focus-visible\)/);
  assert.match(css, /\.unime-papillon-garden__cta-mark--left/);
  assert.match(css, /\.unime-papillon-garden__cta-mark--right/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('CTA frame keeps the label centered independently from its decorative marks', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');
  const css = await read('assets/unime-papillon-garden.css');

  assert.match(source, /unime-papillon-garden__cta-line--top/);
  assert.match(source, /unime-papillon-garden__cta-line--bottom/);
  assert.match(source, /unime-papillon-garden__cta-mark--left/);
  assert.match(source, /unime-papillon-garden__cta-mark--right/);
  assert.match(css, /container-type:\s*inline-size/);
  assert.doesNotMatch(css, /grid-template-columns/);
  assert.match(css, /\.unime-papillon-garden__cta-label[\s\S]*position:\s*absolute[\s\S]*inset-inline-start:\s*50%/);
});

test('CTA size and placement can be tuned independently for desktop and mobile', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');
  const schemaText = source.match(/{% schema %}([\s\S]*?){% endschema %}/)?.[1] ?? '{}';
  const schema = JSON.parse(schemaText);
  const settings = new Map(schema.settings?.map((setting) => [setting.id, setting]));

  assert.equal(settings.get('desktop_cta_width')?.default, 30);
  assert.equal(settings.get('desktop_cta_horizontal')?.default, 50);
  assert.equal(settings.get('desktop_cta_bottom')?.default, 8);
  assert.equal(settings.get('mobile_cta_width')?.default, 47);
  assert.equal(settings.get('mobile_cta_horizontal')?.default, 50);
  assert.equal(settings.get('mobile_cta_bottom')?.default, 16);

  for (const id of [
    'desktop_cta_width',
    'desktop_cta_horizontal',
    'desktop_cta_bottom',
    'mobile_cta_width',
    'mobile_cta_horizontal',
    'mobile_cta_bottom',
  ]) {
    assert.equal(settings.get(id)?.type, 'range', `${id} should be a range setting`);
  }

  assert.match(source, /--papillon-cta-width-desktop:/);
  assert.match(source, /--papillon-cta-x-desktop:/);
  assert.match(source, /--papillon-cta-bottom-desktop:/);
  assert.match(source, /--papillon-cta-width-mobile:/);
  assert.match(source, /--papillon-cta-x-mobile:/);
  assert.match(source, /--papillon-cta-bottom-mobile:/);
});

test('mobile artwork keeps the full description visible above the real CTA', async () => {
  const css = await read('assets/unime-papillon-garden.css');
  const mobileRules = css.split('@media (max-width: 749px) {')[1]?.split('@media (prefers-reduced-motion')[0] ?? '';

  assert.match(mobileRules, /\.unime-papillon-garden__text-art[\s\S]*clip-path:\s*inset\(0 0 34% 0\)/);
  assert.match(mobileRules, /\.unime-papillon-garden__cta-label[\s\S]*font-size:\s*clamp\(8px,\s*2\.2cqi,\s*13px\)/);
});

test('desktop CTA scales proportionally while mobile keeps a practical touch target', async () => {
  const css = await read('assets/unime-papillon-garden.css');
  const desktopRules = css.split('@media (max-width: 749px) {')[0];
  const mobileRules = css.split('@media (max-width: 749px) {')[1]?.split('@media (prefers-reduced-motion')[0] ?? '';

  assert.match(desktopRules, /\.unime-papillon-garden__cta[\s\S]*min-height:\s*32px[\s\S]*aspect-ratio:\s*8\.1 \/ 1/);
  assert.match(mobileRules, /\.unime-papillon-garden__cta[\s\S]*min-height:\s*44px[\s\S]*aspect-ratio:\s*4 \/ 1/);
});

test('section schema exposes the approved merchant controls and preset', async () => {
  const source = await read('sections/unime-papillon-garden.liquid');
  const schemaText = source.match(/{% schema %}([\s\S]*?){% endschema %}/)?.[1] ?? '{}';
  const schema = JSON.parse(schemaText);
  const ids = new Set(schema.settings?.map((setting) => setting.id));

  for (const id of [
    'desktop_background_image',
    'mobile_background_image',
    'desktop_text_art',
    'mobile_text_art',
    'cta_label',
    'cta_link',
    'cta_accessible_label',
    'desktop_cta_width',
    'desktop_cta_horizontal',
    'desktop_cta_bottom',
    'mobile_cta_width',
    'mobile_cta_horizontal',
    'mobile_cta_bottom',
    'width_mode',
    'enable_entrance_motion',
  ]) {
    assert.ok(ids.has(id), `missing schema setting: ${id}`);
  }

  assert.equal(schema.presets?.[0]?.name, 'Buttons Full Img Second');
});

test('component library copies match theme source exactly', async () => {
  const section = await read('sections/unime-papillon-garden.liquid');
  const css = await read('assets/unime-papillon-garden.css');
  const librarySection = await read(
    'shopify-section-library/sections/unime-papillon-garden/source/sections/unime-papillon-garden.liquid'
  );
  const libraryCss = await read(
    'shopify-section-library/sections/unime-papillon-garden/source/assets/unime-papillon-garden.css'
  );
  const readme = await read('shopify-section-library/sections/unime-papillon-garden/README.md');

  assert.equal(librarySection, section);
  assert.equal(libraryCss, css);
  assert.match(readme, /local structural validation/i);
  assert.match(readme, /Shopify Theme Preview remains pending separate authorization/);
});
