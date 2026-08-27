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

test('the original Buttons Full Img implementation remains byte-for-byte unchanged', async () => {
  assert.equal(
    await sha256('sections/section-buttons-full-img.liquid'),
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
  assert.equal((source.match(/unime-papillon-garden__cta-mark/g) ?? []).length, 2);
  assert.match(css, /\.unime-papillon-garden__cta:is\(:hover,\s*:focus-visible\)/);
  assert.match(css, /\.unime-papillon-garden__cta-mark:first-child/);
  assert.match(css, /\.unime-papillon-garden__cta-mark:last-child/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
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
