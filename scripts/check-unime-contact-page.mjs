import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const exists = (file) => fs.existsSync(path.join(root, file));
const read = (file) => {
  const absolutePath = path.join(root, file);

  return fs.existsSync(absolutePath) ? fs.readFileSync(absolutePath, 'utf8') : '';
};

const parseJson = (file) => {
  const source = read(file);

  return source ? JSON.parse(source) : null;
};

const checks = [
  {
    name: 'Contact section, asset, and page template exist',
    run() {
      return (
        exists('sections/unime-contact-page.liquid') &&
        exists('assets/unime-contact-page.css') &&
        exists('templates/page.contact.json') &&
        exists('templates/page.unime-contact.json')
      );
    },
  },
  {
    name: 'Contact section loads its scoped CSS asset',
    run() {
      const source = read('sections/unime-contact-page.liquid');

      return source.includes("{{ 'unime-contact-page.css' | asset_url | stylesheet_tag }}");
    },
  },
  {
    name: 'Contact section uses Shopify native contact and customer forms',
    run() {
      const source = read('sections/unime-contact-page.liquid');

      return (
        source.includes("{% form 'contact'") &&
        source.includes('name="contact[email]"') &&
        source.includes('name="contact[Order number]"') &&
        source.includes('name="contact[Topic]"') &&
        source.includes("{% form 'customer'")
      );
    },
  },
  {
    name: 'Contact section exposes editable quick help blocks',
    run() {
      const source = read('sections/unime-contact-page.liquid');

      return (
        source.includes('"type": "quick_help"') &&
        source.includes('{{ block.shopify_attributes }}') &&
        source.includes('unime-contact-quick-help') &&
        source.includes('unime-contact-card__icon')
      );
    },
  },
  {
    name: 'Contact section includes editable page copy and visual tokens',
    run() {
      const source = read('sections/unime-contact-page.liquid');

      return (
        source.includes('"id": "heading"') &&
        source.includes('"id": "intro_text"') &&
        source.includes('"id": "accent_color"') &&
        source.includes('"id": "support_email"') &&
        source.includes('"id": "footer_left_text"') &&
        source.includes('"id": "reply_time_text"')
      );
    },
  },
  {
    name: 'Contact CSS matches the approved editorial form-first layout',
    run() {
      const source = read('assets/unime-contact-page.css');

      return (
        source.includes('.unime-contact__hero') &&
        source.includes('.unime-contact__main-grid') &&
        source.includes('.unime-contact-form-card') &&
        source.includes('.unime-contact-quick-help') &&
        source.includes('.unime-contact-detail') &&
        source.includes('@media screen and (max-width: 749px)')
      );
    },
  },
  {
    name: 'Page templates render Contact section with default quick help content',
    run() {
      const templates = [
        parseJson('templates/page.contact.json'),
        parseJson('templates/page.unime-contact.json'),
      ];

      return templates.every((parsed) => {
        const section = parsed?.sections?.unime_contact;

        return (
          section?.type === 'unime-contact-page' &&
          Array.isArray(section.block_order) &&
          section.block_order.length >= 5 &&
          Object.values(section.blocks || {}).filter((block) => block.type === 'quick_help').length >= 5
        );
      });
    },
  },
  {
    name: 'Contact page template is not ignored by git or Shopify CLI',
    run() {
      return (
        read('.gitignore').includes('!templates/page.contact.json') &&
        read('.gitignore').includes('!templates/page.unime-contact.json') &&
        read('.shopifyignore').includes('!templates/page.contact.json') &&
        read('.shopifyignore').includes('!templates/page.unime-contact.json')
      );
    },
  },
];

const failures = checks.filter((check) => !check.run());

if (failures.length > 0) {
  console.error('Unime Contact page checks failed:');
  for (const failure of failures) {
    console.error(`- ${failure.name}`);
  }
  process.exit(1);
}

console.log(`Unime Contact page checks passed (${checks.length}/${checks.length}).`);
