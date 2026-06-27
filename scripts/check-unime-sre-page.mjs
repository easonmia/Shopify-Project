import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => {
  const absolutePath = path.join(root, file);
  return fs.existsSync(absolutePath) ? fs.readFileSync(absolutePath, 'utf8') : '';
};
const parseJson = (file) => JSON.parse(read(file));

const checks = [
  {
    name: 'SRE section, CSS, and templates exist',
    run() {
      return (
        exists('sections/unime-sre-page.liquid') &&
        exists('assets/unime-sre-page.css') &&
        exists('templates/page.sre.json') &&
        exists('templates/page.unime-sre.json')
      );
    },
  },
  {
    name: 'SRE section loads scoped CSS and uses native details accordions',
    run() {
      const source = read('sections/unime-sre-page.liquid');
      return (
        source.includes("{{ 'unime-sre-page.css' | asset_url | stylesheet_tag }}") &&
        source.includes('<details') &&
        source.includes('<summary') &&
        source.includes('unime-sre-accordion')
      );
    },
  },
  {
    name: 'SRE section exposes editable shipping and return blocks',
    run() {
      const source = read('sections/unime-sre-page.liquid');
      return (
        source.includes('"type": "shipping_region"') &&
        source.includes('"type": "return_policy"') &&
        source.includes('{{ block.shopify_attributes }}') &&
        source.includes('"id": "standard_text"') &&
        source.includes('"id": "duties_text"')
      );
    },
  },
  {
    name: 'SRE CSS matches the editorial policy layout',
    run() {
      const source = read('assets/unime-sre-page.css');
      return (
        source.includes('.unime-sre__hero') &&
        source.includes('.unime-sre__main-grid') &&
        source.includes('.unime-sre-nav') &&
        source.includes('.unime-sre-support') &&
        source.includes('@media screen and (max-width: 749px)')
      );
    },
  },
  {
    name: 'SRE templates render section with shipping and return defaults',
    run() {
      return ['templates/page.sre.json', 'templates/page.unime-sre.json'].every((file) => {
        const section = parseJson(file)?.sections?.unime_sre;
        const blocks = Object.values(section?.blocks || {});
        return (
          section?.type === 'unime-sre-page' &&
          blocks.filter((block) => block.type === 'shipping_region').length >= 5 &&
          blocks.filter((block) => block.type === 'return_policy').length >= 3
        );
      });
    },
  },
  {
    name: 'SRE templates are not ignored by git or Shopify CLI',
    run() {
      return (
        read('.gitignore').includes('!templates/page.sre.json') &&
        read('.gitignore').includes('!templates/page.unime-sre.json') &&
        read('.shopifyignore').includes('!templates/page.sre.json') &&
        read('.shopifyignore').includes('!templates/page.unime-sre.json')
      );
    },
  },
];

const failures = checks.filter((check) => !check.run());

if (failures.length > 0) {
  console.error('Unime SRE page checks failed:');
  for (const failure of failures) {
    console.error(`- ${failure.name}`);
  }
  process.exit(1);
}

console.log(`Unime SRE page checks passed (${checks.length}/${checks.length}).`);
