import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Liquid } from 'liquidjs';

async function render(file, settings, blocks) {
  const source = (await readFile(new URL(`../sections/${file}.liquid`, import.meta.url), 'utf8'))
    .split(/{%\s*schema\s*%}/)[0];
  const liquid = new Liquid({ strictFilters: true });
  liquid.registerFilter('asset_url', (value) => value);
  liquid.registerFilter('stylesheet_tag', () => '');
  liquid.registerTag('render', { render: () => '<img alt="">' });
  return liquid.parseAndRender(source, { section: { settings, blocks } });
}

// Check rendered container nesting before a browser silently repairs invalid HTML.
function containers(html) {
  const stack = [];
  const elements = [];
  for (const token of html.matchAll(/<(\/?)(section|div)\b([^>]*)>/g)) {
    const [, closing, tag, attributes] = token;
    if (closing) {
      assert.equal(stack.pop()?.tag, tag, `unexpected closing ${tag}`);
    } else {
      const element = { tag, className: attributes.match(/class="([^"]*)"/)?.[1], parent: stack.at(-1) };
      elements.push(element);
      stack.push(element);
    }
  }
  assert.equal(stack.length, 0, 'all containers should close');
  return elements;
}

for (const count of [0, 1, 3]) {
  test(`Three Banner keeps balanced containers with ${count} cards`, async () => {
    const blocks = Array.from({ length: count }, () => ({ settings: { title: 'Garden', url: '/collections/all', url_text: 'Shop' } }));
    const elements = containers(await render('section-three-banner-title', { header_text: 'Collection' }, blocks));
    const cards = elements.filter((element) => element.className === 'three-banner-title-image-item');
    assert.equal(cards.length, count);
    assert.ok(cards.every((element) => element.parent.className === 'three-banner-title-image-items'));
  });
}

for (const image of [null, { src: '/garden.jpg' }]) {
  for (const count of [0, 2]) {
    test(`Half Image preserves sibling panels with image=${Boolean(image)} and ${count} hotspots`, async () => {
      const blocks = Array.from({ length: count }, () => ({ settings: { small_img_title: 'Details' } }));
      const elements = containers(await render('section-button-cirecle-half-image', { big_image: image }, blocks));
      const main = elements.find((element) => element.className === 'section-buttons-circle-half-image-container');
      const big = elements.find((element) => element.className === 'big-img-wrapper');
      const small = elements.find((element) => element.className === 'half-small-image-wrapper');
      assert.equal(big.parent, main);
      assert.equal(small.parent, main);
      const hotspots = elements.filter((element) => element.className === 'big-img-buttons');
      assert.equal(hotspots.length, count);
      assert.ok(hotspots.every((element) => element.parent.className === 'big-img'));
    });
  }
}
