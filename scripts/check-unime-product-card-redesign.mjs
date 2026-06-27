import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));

const checks = [
  {
    name: 'shared badge snippet supports all requested badge styles',
    run() {
      const source = read('snippets/unime-product-badges.liquid');
      const required = [
        'new-arrival',
        'pre-order',
        'blind-box',
        'full-collection',
        'seasonal',
        'limited-edition',
        'bogo-free',
        'sold-out',
      ];

      return required.every((style) => source.includes(style));
    },
  },
  {
    name: 'shared badge snippet does not use native badge class that overrides Unime colors',
    run() {
      const source = read('snippets/unime-product-badges.liquid');

      return (
        source.includes('class="unime-product-badge unime-product-badge--sold-out"') &&
        !source.includes('class="unime-product-badge unime-product-badge--sold-out product-badges__badge') &&
        !source.includes('product-badges__badge product-badges__badge--rectangle')
      );
    },
  },
  {
    name: 'heart snippet exists and uses native product form semantics',
    run() {
      if (!exists('snippets/unime-card-heart.liquid')) return false;
      const source = read('snippets/unime-card-heart.liquid');

      return (
        source.includes("form 'product'") &&
        source.includes('data-unime-card-heart') &&
        source.includes("action_mode = 'choose'")
      );
    },
  },
  {
    name: 'custom product card uses unified Unime classes and shared heart',
    run() {
      const source = read('snippets/new-product-card.liquid');

      return (
        source.includes('unime-product-card') &&
        source.includes("render 'unime-card-heart'") &&
        source.includes('product.metafields.custom.card_subtitle')
      );
    },
  },
  {
    name: 'default Horizon product cards use unified Unime classes and shared heart',
    run() {
      const source = read('snippets/product-card.liquid');

      return source.includes('unime-product-card') && source.includes("render 'unime-card-heart'");
    },
  },
  {
    name: 'heart behavior script is loaded and dispatches cart update feedback',
    run() {
      if (!exists('assets/unime-card-heart.js')) return false;
      const script = read('assets/unime-card-heart.js');
      const loader = read('snippets/scripts.liquid');

      return (
        script.includes('data-unime-card-heart') &&
        script.includes("ThemeEvents.cartUpdate") &&
        script.includes('aria-pressed') &&
        loader.includes('unime-card-heart.js')
      );
    },
  },
  {
    name: 'heart script syncs active state, supports remove, and flies from product media',
    run() {
      const script = read('assets/unime-card-heart.js');
      const heartSnippet = read('snippets/unime-card-heart.liquid');

      return (
        script.includes('syncHeartsFromCart') &&
        script.includes('removeVariantFromCart') &&
        script.includes('Theme.routes.cart_change_url') &&
        script.includes('fly-to-cart') &&
        script.includes('findFlySource') &&
        heartSnippet.includes('data-add-to-cart-animation="false"')
      );
    },
  },
  {
    name: 'Eight Card Slide no longer overrides Unime badge colors',
    run() {
      const baseCss = read('assets/base.css');
      const sectionCss = read('assets/section-eight-card-slide.autostyle.css');
      const sectionScss = read('src/scss/entry/section-eight-card-slide.scss');

      return (
        !baseCss.includes('.badge.sold-out') &&
        !baseCss.includes('#8bc34a') &&
        !sectionCss.includes('.eight-card-slide-container .eight-card-slide-items .badge.sold-out') &&
        !sectionCss.includes('#8bc34a') &&
        !sectionScss.includes('.badge.sold-out') &&
        !sectionScss.includes('#8bc34a')
      );
    },
  },
  {
    name: 'Unime card CSS defines reference badge and bottom-right heart styles',
    run() {
      const source = read('assets/unime-product-card.autostyle.css');

      return (
        source.includes('.unime-product-badge--blind-box') &&
        source.includes('.unime-product-badge__icon') &&
        source.includes('.unime-card-heart') &&
        source.includes('bottom:') &&
        source.includes('aspect-ratio: 1')
      );
    },
  },
  {
    name: 'product card title and price use Unime editorial styling',
    run() {
      const css = read('assets/unime-product-card.autostyle.css');
      const cardScss = read('src/scss/new-product-card.scss');
      const sliderScss = read('src/scss/entry/section-eight-card-slide.scss');

      return (
        css.includes('[ref="productTitleLink"]') &&
        css.includes('font-family: "Playfair Display", Georgia, serif;') &&
        css.includes('font-variant-numeric: tabular-nums;') &&
        css.includes('.new-product-card .regular-price') &&
        css.includes('.compare-at-price') &&
        cardScss.includes('font-family: "Playfair Display", Georgia, serif;') &&
        sliderScss.includes('font-family: "Playfair Display", Georgia, serif;') &&
        !cardScss.includes('#b12704') &&
        !sliderScss.includes('#b12704')
      );
    },
  },
  {
    name: 'card heart has a stable full-size hit area',
    run() {
      const source = read('assets/unime-product-card.autostyle.css');

      return (
        source.includes('.unime-card-heart-form add-to-cart-component') &&
        source.includes('.unime-card-heart__icon *') &&
        source.includes('pointer-events: none;') &&
        !source.includes('.unime-card-heart-form form {\n  display: contents;')
      );
    },
  },
];

const failures = checks.filter((check) => !check.run());

if (failures.length > 0) {
  console.error('Unime product card redesign checks failed:');
  for (const failure of failures) {
    console.error(`- ${failure.name}`);
  }
  process.exit(1);
}

console.log(`Unime product card redesign checks passed (${checks.length}/${checks.length}).`);
