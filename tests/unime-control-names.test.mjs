import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Liquid } from 'liquidjs';

async function render(file, context) {
  const source = (await readFile(new URL(`../${file}`, import.meta.url), 'utf8'))
    .split('{% schema %}')[0]
    .replace(/{% stylesheet %}[\s\S]*?{% endstylesheet %}/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/{% render\b[\s\S]*?%}/g, '');
  const liquid = new Liquid({ strictFilters: true });
  liquid.registerFilter('asset_url', (value) => value);
  liquid.registerFilter('stylesheet_tag', () => '');
  liquid.registerFilter('image_url', () => '/image.jpg');
  liquid.registerFilter('image_tag', () => '<img src="/image.jpg" alt="">');
  liquid.registerFilter('money', (value) => String(value));
  return liquid.parseAndRender(source, context);
}

for (const inverse of [false, true]) {
  test(`logo link has the shop name with ${inverse ? 'inverse' : 'normal'} artwork`, async () => {
    const html = await render('blocks/_header-logo.liquid', {
      shop: { name: 'Unime & Friends' },
      routes: { root_url: '/en-nz' },
      template: { name: 'index' },
      section: { settings: { enable_transparent_header_home: inverse, home_color_scheme: 'inverse' } },
      block: { settings: {} },
      settings: { logo: { aspect_ratio: 2 }, logo_inverse: { aspect_ratio: 2 }, logo_height: 40, logo_height_mobile: 30 },
    });
    const anchor = html.match(/<a\b[\s\S]*?>/)?.[0] ?? '';
    assert.match(anchor, /aria-label="Unime &amp; Friends"/);
    assert.match(anchor, /href="\/en-nz"/);
  });
}

for (const [name, blockSettings, expected] of [
  ['selected product', { product: { title: 'Pearl & Rose', price: 6900, url: '/products/pearl' }, small_img_title: 'Old label' }, 'Pearl &amp; Rose'],
  ['custom title', { small_img_title: 'Garden details' }, 'Garden details'],
  ['custom action fallback', { small_img_url_text: 'Explore details' }, 'Explore details'],
  ['default action fallback', {}, 'View Product'],
  ['blank markup title', { small_img_title: '<br>', small_img_url_text: 'See details' }, 'See details'],
  ['whitespace-only title and action', { small_img_title: '  ', small_img_url_text: '  ' }, 'View Product'],
]) {
  test(`hotspot has an accessible name from its ${name}`, async () => {
    const html = await render('sections/section-buttons-full-img.liquid', {
      section: { id: 'hotspot', settings: { full_image: { url: '/campaign.jpg' } }, blocks: [{ settings: blockSettings }] },
    });
    const control = html.match(/<div\b[^>]*class="button-circle js-toggle-btn"[^>]*>/)?.[0] ?? '';
    assert.ok(control.includes(`aria-label="${expected}"`));
    assert.match(control, /role="button"/);
    assert.match(control, /tabindex="0"/);
    assert.match(control, /aria-expanded="false"/);
  });
}

for (const [name, url, label, linked] of [
  ['configured action', '/collections/garden', 'Shop garden', true],
  ['blank address', '', 'Shop garden', false],
  ['placeholder address', '#', 'Shop garden', false],
  ['missing text', '/collections/garden', '', false],
  ['whitespace text', '/collections/garden', '   ', false],
]) {
  test(`Three Banner renders no empty or placeholder link for ${name}`, async () => {
    const html = await render('sections/section-three-banner-title.liquid', {
      section: { settings: {}, blocks: [{ settings: { url, url_text: label } }] },
    });
    const links = [...html.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/g)];
    assert.equal(links.length, linked ? 1 : 0);
    if (linked) assert.equal(links[0][1].trim(), label);
    if (!linked && label.trim()) assert.ok(html.includes(label), 'non-link text should remain visible');
  });
}
