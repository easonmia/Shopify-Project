import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const exists = (file) => fs.existsSync(path.join(root, file));
const readIfExists = (file) => (exists(file) ? read(file) : '');

const blockFile = 'blocks/unime-product-accordions.liquid';

const checks = [
  {
    name: 'product accordion block exists',
    run() {
      return exists(blockFile);
    },
  },
  {
    name: 'block renders the five requested product information rows',
    run() {
      const source = readIfExists(blockFile);
      const headings = ['DESCRIPTION', 'HOW IT WORKS', 'SIZING', 'SHIPPING & DELIVERY', 'REVIEWS'];

      return headings.every((heading) => source.includes(heading));
    },
  },
  {
    name: 'block uses product metafield fallbacks and Shopify product description',
    run() {
      const source = readIfExists(blockFile);
      const required = [
        'product_resource.metafields.custom.pdp_description',
        'product_resource.description',
        'product_resource.metafields.custom.how_it_works',
        'product_resource.metafields.custom.sizing',
        'product_resource.metafields.custom.shipping_delivery',
        'product_resource.metafields.custom.reviews_summary',
        'metafield_tag',
      ];

      return required.every((item) => source.includes(item));
    },
  },
  {
    name: 'block avoids duplicate page settings and keeps reusable editor fallbacks',
    run() {
      const source = readIfExists(blockFile);
      const required = [
        'block.settings.how_it_works_text',
        'block.settings.sizing_text',
        'block.settings.shipping_text',
        "content_for 'blocks'",
        '"type": "@app"',
      ];
      const removedPageSettings = [
        'block.settings.how_it_works_page',
        'block.settings.sizing_page',
        'block.settings.shipping_page',
        '"type": "page"',
      ];

      return (
        required.every((item) => source.includes(item)) &&
        removedPageSettings.every((item) => !source.includes(item))
      );
    },
  },
  {
    name: 'accordion is accessible and does not touch buying logic',
    run() {
      const source = readIfExists(blockFile);

      return (
        source.includes('<details') &&
        source.includes('<summary') &&
        source.includes('aria-controls') &&
        !source.includes("form 'product'") &&
        !source.includes('add-to-cart') &&
        !source.includes('variant-picker') &&
        !source.includes('quantity-selector')
      );
    },
  },
  {
    name: 'block is a theme-editor product details block',
    run() {
      const source = readIfExists(blockFile);

      return source.includes('"name": "Unime product accordions"') && source.includes('"tag": null');
    },
  },
];

const failures = checks.filter((check) => !check.run());

if (failures.length > 0) {
  console.error('Unime product accordion checks failed:');
  for (const failure of failures) {
    console.error(`- ${failure.name}`);
  }
  process.exit(1);
}

console.log(`Unime product accordion checks passed (${checks.length}/${checks.length}).`);
