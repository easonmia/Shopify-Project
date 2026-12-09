import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Liquid } from 'liquidjs';

const sections = [
  { file: 'unime-split-collection-feature', images: ['left_image', 'feature_image'] },
  { file: 'section-banner-message', images: ['banner_image'] },
];

async function renderImages(section, alt, includeImages = true) {
  const source = (await readFile(new URL(`../sections/${section.file}.liquid`, import.meta.url), 'utf8'))
    .split('{% schema %}')[0]
    .replace(/{% style %}[\s\S]*?{% endstyle %}/g, '');
  const liquid = new Liquid({ strictFilters: true });
  const calls = [];
  liquid.registerFilter('asset_url', (asset) => asset);
  liquid.registerFilter('stylesheet_tag', () => '');
  liquid.registerFilter('placeholder_svg_tag', () => '<svg></svg>');
  liquid.registerFilter('image_url', (image) => image);
  // Capture the contract passed to Shopify's image_tag. The real Liquid engine
  // must supply a string for alt, including when image metadata has no value.
  liquid.registerFilter('image_tag', (image, ...attributes) => {
    calls.push({ image, attributes: Object.fromEntries(attributes) });
    return '';
  });
  const settings = Object.fromEntries(section.images.map((name) => [
    name,
    includeImages ? { url: `/${name}.jpg`, alt } : null,
  ]));
  const html = await liquid.parseAndRender(source, { section: { id: 'test', settings } });
  return { calls, html };
}

for (const section of sections) {
  for (const [name, alt, expected] of [
    ['missing metadata', undefined, ''],
    ['null metadata', null, ''],
    ['an intentionally empty description', '', ''],
    ['an authored description', 'Pearl & ribbon details on "Rose" nails', 'Pearl & ribbon details on "Rose" nails'],
  ]) {
    test(`${section.file} supplies an explicit alt string for ${name}`, async () => {
      const { calls } = await renderImages(section, alt);
      assert.equal(calls.length, section.images.length);
      for (const call of calls) {
        assert.equal(typeof call.attributes.alt, 'string');
        assert.equal(call.attributes.alt, expected);
        assert.equal(call.attributes.loading, 'lazy');
        assert.equal(call.image.alt, alt, 'image metadata must not be changed');
      }
    });
  }

  test(`${section.file} keeps the placeholder when images are not configured`, async () => {
    const { calls, html } = await renderImages(section, undefined, false);
    assert.equal(calls.length, 0);
    assert.match(html, /placeholder/);
  });
}
