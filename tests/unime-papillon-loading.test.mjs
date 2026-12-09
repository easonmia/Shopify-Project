import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Liquid } from 'liquidjs';

const source = (await readFile(new URL('../sections/unime-papillon-garden.liquid', import.meta.url), 'utf8'))
  .split('{% schema %}')[0];

// Shopify supplies these filters. Keep its boundary small so the real Liquid
// engine, rather than a duplicated JavaScript policy, decides loading behavior.
const liquid = new Liquid({ strictFilters: true });
liquid.registerFilter('asset_url', (asset) => `/assets/${asset}`);
liquid.registerFilter('stylesheet_tag', () => '');
liquid.registerFilter('image_url', (image) => image.url);
liquid.registerFilter('image_tag', (url, ...attributes) => {
  const rendered = attributes.map(([name, value]) => `${name}="${value}"`).join(' ');
  return `<img src="${url}" ${rendered}>`;
});

const settings = {
  desktop_background_image: { url: '/desktop.jpg' },
  mobile_background_image: { url: '/mobile.jpg' },
  desktop_text_art: { url: '/desktop-text.png' },
  mobile_text_art: { url: '/mobile-text.png' },
  cta_label: 'Explore',
  cta_link: '/collections/papillon-garden',
};

async function render(position, overrides = {}) {
  return liquid.parseAndRender(source, { section: { ...position, settings: { ...settings, ...overrides } } });
}

function attributesFor(html, className) {
  const tag = [...html.matchAll(/<img\b[^>]*>/g)]
    .map(([tag]) => tag)
    .find((tag) => tag.includes(`class="${className}"`));
  assert.ok(tag, `missing rendered image: ${className}`);
  return Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
}

for (const [name, position, loading, priority] of [
  ['first template section', { index: 1, location: 'template' }, 'eager', 'high'],
  ['second template section', { index: 2, location: 'template' }, 'eager', 'auto'],
  ['third template section', { index: 3, location: 'template' }, 'eager', 'auto'],
  ['fourth template section', { index: 4, location: 'template' }, 'lazy', 'auto'],
  ['editor with no index', { location: 'template' }, 'eager', 'auto'],
  ['static rendering with no position', {}, 'eager', 'auto'],
  ['first footer section', { index: 1, location: 'footer' }, 'lazy', 'auto'],
  ['first header section', { index: 1, location: 'header' }, 'eager', 'auto'],
]) {
  test(`image loading remains appropriate for the ${name}`, async () => {
    const html = await render(position);
    const background = attributesFor(html, 'unime-papillon-garden__background-image');
    const text = attributesFor(html, 'unime-papillon-garden__text-art-image');
    assert.equal(background.loading, loading);
    assert.equal(background.fetchpriority, priority);
    assert.equal(text.loading, loading);
    assert.notEqual(text.fetchpriority, 'high', 'only the background should receive high priority');
    assert.equal(background.alt, '');
    assert.match(html, /media="\(max-width: 749px\)"/);
    assert.match(html, /srcset="\/mobile.jpg"/);
  });
}

test('mobile-only artwork still renders when the desktop image is empty', async () => {
  const html = await render({ index: 1, location: 'template' }, { desktop_background_image: null });
  const image = attributesFor(html, 'unime-papillon-garden__background-image');
  assert.equal(image.src, '/mobile.jpg');
  assert.equal(image.loading, 'eager');
});

test('missing artwork keeps the placeholder without an empty image request', async () => {
  const html = await render({ index: 1, location: 'template' }, {
    desktop_background_image: null,
    mobile_background_image: null,
    desktop_text_art: null,
    mobile_text_art: null,
  });
  assert.match(html, /unime-papillon-garden__background-placeholder/);
  assert.doesNotMatch(html, /<img\b/);
});
