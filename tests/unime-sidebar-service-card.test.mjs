import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const headerDrawer = read('snippets/header-drawer.liquid');
const headerMenu = read('blocks/_header-menu.liquid');
const themeSettings = JSON.parse(read('config/settings_schema.json'));
const previewFixture = read('tests/fixtures/unime-sidebar-service-card-preview.html');

test('renders the service card after primary navigation and before utility links', () => {
  const navigationEnd = headerDrawer.indexOf('</nav>');
  const cardRender = headerDrawer.indexOf("render 'unime-sidebar-service-card'");
  const utilityLinks = headerDrawer.indexOf('menu-drawer__utility-links');

  assert.ok(navigationEnd >= 0, 'primary navigation should exist');
  assert.ok(cardRender > navigationEnd, 'service card should follow primary navigation');
  assert.ok(cardRender < utilityLinks, 'service card should precede utility links');
});

test('precomputes the animation index before passing it to Liquid render', () => {
  const cardRender = headerDrawer.match(/{% render 'unime-sidebar-service-card',[\s\S]*?%}/)?.[0] ?? '';

  assert.match(headerDrawer, /assign service_card_animation_index = linklist\.links\.size \| plus: 1/);
  assert.match(cardRender, /animation_index: service_card_animation_index/);
  assert.doesNotMatch(cardRender, /animation_index:[^\n]*\|/);
});

test('does not shift the existing utility links or brand animation sequence', () => {
  const utilityBlock = headerDrawer.match(/class="menu-drawer__utility-links[\s\S]*?style="([^"]+)"/)?.[1];
  const brandBlock = headerDrawer.match(/class="unime-menu__brand[\s\S]*?style="([^"]+)"/)?.[1];

  assert.equal(utilityBlock, '--menu-drawer-animation-index: {{ linklist.links.size }};');
  assert.equal(brandBlock, '--menu-drawer-animation-index: {{ linklist.links.size | plus: 2 }};');
});

test('the existing menu drawer stays byte-for-byte identical outside the single card insertion', () => {
  const cardInsertion = `
      {% if use_unime_drawer_style %}
        {% assign service_card_animation_index = linklist.links.size | plus: 1 %}
        {% render 'unime-sidebar-service-card',
          card_settings: block_settings,
          animation_index: service_card_animation_index
        %}
      {% endif %}`;

  assert.ok(headerDrawer.includes(cardInsertion), 'expected the isolated card insertion block');
  const withoutCardInsertion = headerDrawer.replace(cardInsertion, '');
  const baselineHash = createHash('sha256').update(withoutCardInsertion).digest('hex');

  assert.equal(baselineHash, '0bec818bd338e49b80952a819be637c07396ec05bac1286e75f72f464d73e8aa');
});

test('preview preserves the current two-row currency and language controls', () => {
  assert.equal((previewFixture.match(/class="preview-utility__row"/g) || []).length, 2);
  assert.match(previewFixture, /<span>NZD\$<\/span>/);
  assert.match(previewFixture, /<span>LANGUAGE <small>EN<\/small><\/span>/);
  assert.doesNotMatch(previewFixture, /NZD\$ · LANGUAGE EN/);
});

test('preview keeps the original utility icons, carets, and Unime Nails brand below the inserted card', () => {
  const cardIndex = previewFixture.indexOf('class="unime-service-card focus-inset"');
  const utilityIndex = previewFixture.indexOf('class="preview-utility"');
  const brandIndex = previewFixture.indexOf('class="preview-brand"');

  assert.equal((previewFixture.match(/class="preview-utility__icon"/g) || []).length, 2);
  assert.equal((previewFixture.match(/class="preview-utility__caret"/g) || []).length, 2);
  assert.match(previewFixture, /src="\.\.\/\.\.\/assets\/unime-red-logo\.png"/);
  assert.ok(cardIndex < utilityIndex, 'card should sit before the untouched utility panel');
  assert.ok(utilityIndex < brandIndex, 'the existing brand should remain below utilities');
});

test('keeps the whole service card as one accessible link', () => {
  const snippet = read('snippets/unime-sidebar-service-card.liquid');

  assert.match(snippet, /<a[\s\S]*class="unime-service-card/);
  assert.match(snippet, /aria-label=/);
  assert.match(snippet, /YOUR NEXT WEBSITE/);
  assert.match(snippet, /UNIQUELY YOURS\./);
  assert.match(snippet, /BUILT BY ME\./);
  assert.match(snippet, /SHOPIFY DESIGN · DEVELOPMENT/);
  assert.match(snippet, /START A PROJECT/);
  assert.equal((snippet.match(/<a\b/g) || []).length, 1, 'card must not contain nested links');
});

test('loads a dedicated stylesheet and optimized cloud asset', () => {
  const snippet = read('snippets/unime-sidebar-service-card.liquid');
  const imagePath = new URL('../assets/unime-sidebar-service-cloud.webp', import.meta.url);

  assert.match(snippet, /unime-sidebar-service-card\.css/);
  assert.match(snippet, /unime-sidebar-service-cloud\.webp/);
  assert.ok(existsSync(imagePath), 'optimized cloud background should exist');
  assert.ok(statSync(imagePath).size < 100_000, 'cloud background should stay below 100 KB');
});

test('provides responsive, focus-visible, and reduced-motion behavior', () => {
  const css = read('assets/unime-sidebar-service-card.css');
  const mobileRules = css.match(/@media screen and \(max-width: 520px\)[\s\S]*?(?=@media screen and \(max-width: 379px\))/)?.[0];

  assert.match(css, /aspect-ratio:\s*3\s*\/\s*1/);
  assert.match(mobileRules, /min-height:\s*9\.5rem/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /min-height:\s*44px/);
  assert.doesNotMatch(css, /canvas|webgl|three\.js/i);
});

test('exposes safe Theme Editor controls without hardcoding a portfolio URL', () => {
  assert.match(headerMenu, /"id":\s*"unime_service_card_enabled"/);
  assert.match(headerMenu, /"id":\s*"unime_service_card_link"/);
  assert.match(headerMenu, /"id":\s*"unime_service_card_new_tab"/);
  assert.doesNotMatch(headerDrawer, /https?:\/\/[^'"\s]+/);
});

test('lets merchants customize every visible card message and the cloud image', () => {
  const serviceCardGroup = themeSettings.find((group) => group.name === 'Website service card');
  const settingIds = serviceCardGroup?.settings.map((setting) => setting.id).filter(Boolean);
  const snippet = read('snippets/unime-sidebar-service-card.liquid');

  assert.ok(serviceCardGroup, 'a dedicated Website service card group should exist in Theme settings');
  assert.deepEqual(settingIds, [
    'unime_service_card_image',
    'unime_service_card_eyebrow',
    'unime_service_card_statement',
    'unime_service_card_service',
    'unime_service_card_button_label',
  ]);
  assert.match(snippet, /settings\.unime_service_card_image/);
  assert.match(snippet, /settings\.unime_service_card_eyebrow/);
  assert.match(snippet, /settings\.unime_service_card_statement/);
  assert.match(snippet, /settings\.unime_service_card_service/);
  assert.match(snippet, /settings\.unime_service_card_button_label/);
  assert.match(snippet, /image_url:[\s\S]*image_tag:/);
});
