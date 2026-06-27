import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => {
  const absolutePath = path.join(root, file);

  return fs.existsSync(absolutePath) ? fs.readFileSync(absolutePath, 'utf8') : '';
};

const checks = [
  {
    name: 'FAQ section, assets, and page template exist',
    run() {
      return (
        exists('sections/unime-faq-guide.liquid') &&
        exists('assets/unime-faq-guide.css') &&
        exists('assets/unime-faq-guide.js') &&
        exists('templates/page.unime-faq.json')
      );
    },
  },
  {
    name: 'FAQ section loads scoped CSS and JavaScript assets',
    run() {
      const source = read('sections/unime-faq-guide.liquid');

      return (
        source.includes("{{ 'unime-faq-guide.css' | asset_url | stylesheet_tag }}") &&
        source.includes("<script src=\"{{ 'unime-faq-guide.js' | asset_url }}\" defer=\"defer\"></script>")
      );
    },
  },
  {
    name: 'FAQ section exposes editable topic, FAQ, and support card blocks',
    run() {
      const source = read('sections/unime-faq-guide.liquid');

      return (
        source.includes('"type": "topic"') &&
        source.includes('"type": "faq_item"') &&
        source.includes('"type": "support_card"') &&
        source.includes('{{ block.shopify_attributes }}')
      );
    },
  },
  {
    name: 'FAQ markup includes topic navigation and accordion hooks',
    run() {
      const source = read('sections/unime-faq-guide.liquid');

      return (
        source.includes('data-unime-faq-section') &&
        source.includes('data-unime-faq-nav') &&
        source.includes('data-unime-faq-question') &&
        source.includes('data-unime-faq-panel') &&
        source.includes('aria-expanded')
      );
    },
  },
  {
    name: 'FAQ JavaScript supports accordion toggles, active nav, and smooth scroll',
    run() {
      const source = read('assets/unime-faq-guide.js');

      return (
        source.includes('data-unime-faq-section') &&
        source.includes('aria-expanded') &&
        source.includes('scrollTo') &&
        source.includes('setActiveNav') &&
        source.includes('toggleItem')
      );
    },
  },
  {
    name: 'FAQ CSS matches approved editorial layout and mobile topic chips',
    run() {
      const source = read('assets/unime-faq-guide.css');

      return (
        source.includes('.unime-faq__hero') &&
        source.includes('.unime-faq-nav') &&
        source.includes('.unime-faq-item') &&
        source.includes('position: sticky') &&
        source.includes('@media screen and (max-width: 989px)')
      );
    },
  },
  {
    name: 'Page template renders the FAQ section with default content',
    run() {
      const source = read('templates/page.unime-faq.json');
      if (!source) return false;

      const parsed = JSON.parse(source);
      const section = parsed.sections?.unime_faq;

      return (
        section?.type === 'unime-faq-guide' &&
        Array.isArray(section.block_order) &&
        section.block_order.length >= 20 &&
        Object.values(section.blocks || {}).some((block) => block.type === 'topic') &&
        Object.values(section.blocks || {}).some((block) => block.type === 'faq_item') &&
        Object.values(section.blocks || {}).some((block) => block.type === 'support_card')
      );
    },
  },
  {
    name: 'FAQ page template is not ignored by git',
    run() {
      const source = read('.gitignore');

      return source.includes('!templates/page.unime-faq.json');
    },
  },
];

const failures = checks.filter((check) => !check.run());

if (failures.length > 0) {
  console.error('Unime FAQ page checks failed:');
  for (const failure of failures) {
    console.error(`- ${failure.name}`);
  }
  process.exit(1);
}

console.log(`Unime FAQ page checks passed (${checks.length}/${checks.length}).`);
