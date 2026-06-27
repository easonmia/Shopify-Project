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
    name: 'Terms section, CSS, and templates exist',
    run() {
      return (
        exists('sections/unime-terms-legals-page.liquid') &&
        exists('assets/unime-terms-legals-page.css') &&
        exists('templates/page.terms-legals.json') &&
        exists('templates/page.unime-terms-legals.json')
      );
    },
  },
  {
    name: 'Terms section loads scoped CSS and uses native details accordions',
    run() {
      const source = read('sections/unime-terms-legals-page.liquid');
      return (
        source.includes("{{ 'unime-terms-legals-page.css' | asset_url | stylesheet_tag }}") &&
        source.includes('<details') &&
        source.includes('<summary') &&
        source.includes('unime-legal-accordion')
      );
    },
  },
  {
    name: 'Terms section exposes editable policy and link blocks',
    run() {
      const source = read('sections/unime-terms-legals-page.liquid');
      return (
        source.includes('"type": "policy_item"') &&
        source.includes('"type": "link_card"') &&
        source.includes('{{ block.shopify_attributes }}') &&
        source.includes('"id": "open_by_default"')
      );
    },
  },
  {
    name: 'Terms section includes editable launch and legal copy settings',
    run() {
      const source = read('sections/unime-terms-legals-page.liquid');
      return (
        source.includes('"id": "heading"') &&
        source.includes('"id": "intro_text"') &&
        source.includes('"id": "notice_text"') &&
        source.includes('"id": "support_email"') &&
        source.includes('"id": "accent_color"')
      );
    },
  },
  {
    name: 'Terms CSS matches the editorial legal layout',
    run() {
      const source = read('assets/unime-terms-legals-page.css');
      return (
        source.includes('.unime-legal__hero') &&
        source.includes('.unime-legal__main-grid') &&
        source.includes('.unime-legal-nav') &&
        source.includes('.unime-legal-support') &&
        source.includes('@media screen and (max-width: 749px)')
      );
    },
  },
  {
    name: 'Terms templates render policy and link defaults',
    run() {
      return ['templates/page.terms-legals.json', 'templates/page.unime-terms-legals.json'].every((file) => {
        const section = parseJson(file)?.sections?.unime_terms_legals;
        const blocks = Object.values(section?.blocks || {});
        return (
          section?.type === 'unime-terms-legals-page' &&
          blocks.filter((block) => block.type === 'policy_item').length >= 8 &&
          blocks.filter((block) => block.type === 'link_card').length >= 3
        );
      });
    },
  },
  {
    name: 'Terms templates are not ignored by git or Shopify CLI',
    run() {
      return (
        read('.gitignore').includes('!templates/page.terms-legals.json') &&
        read('.gitignore').includes('!templates/page.unime-terms-legals.json') &&
        read('.shopifyignore').includes('!templates/page.terms-legals.json') &&
        read('.shopifyignore').includes('!templates/page.unime-terms-legals.json')
      );
    },
  },
];

const failures = checks.filter((check) => !check.run());

if (failures.length > 0) {
  console.error('Unime Terms & Legals page checks failed:');
  for (const failure of failures) {
    console.error(`- ${failure.name}`);
  }
  process.exit(1);
}

console.log(`Unime Terms & Legals page checks passed (${checks.length}/${checks.length}).`);
