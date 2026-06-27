# Shopify Interview Questions Based On Unime Nails Work

## How does a Shopify section schema work?

A section schema is the JSON configuration inside a Liquid section. It defines the section name, settings, blocks, and presets that appear in the Shopify theme editor. In my work, sections like the Press-On Nail Guide and FAQ Guide use schema settings so content can be edited without changing code.

## How do blocks make a section merchant-customisable?

Blocks let merchants add, remove, or reorder repeated content inside a section. For example, a guide section can use blocks for repeated steps, and a carousel can use blocks for repeated media items.

## How do you scope CSS to avoid affecting other sections?

I try to keep styles tied to section-specific class names or dedicated section CSS assets. I am careful with global files like `base.css` because changes there can affect many pages.

## How do you handle responsive design in Shopify sections?

I check desktop and mobile layouts separately, especially for hero images, split layouts, product cards, and carousels. I use screenshots to verify spacing, wrapping, image cropping, and tap targets.

## How would you debug a section that does not appear in the theme editor?

I would check whether the section has valid `{% schema %}` JSON, whether it has a preset if it should be addable, whether the file is in the `sections/` folder, and whether the JSON template references the correct section type.

## How would you improve accessibility in a carousel?

I would check keyboard navigation, focus order, button labels, slide announcements, reduced-motion support, and whether users can pause or control motion. I would also make sure images have useful alt text.

## How would you explain Liquid to a non-technical stakeholder?

Liquid is Shopify's theme language. It lets the storefront show dynamic store content like products, collections, images, and settings, while still producing HTML for customers to view in the browser.

## What is the difference between a template and a section?

A template controls the page structure for a page type, such as a product page or custom page. A section is a reusable content module that can be placed inside templates and edited in the theme editor.

## How do you organise reusable Shopify components?

I use sections for full-width page modules, snippets for reusable pieces of markup, assets for CSS/JS/images, and documentation to explain where each part is used.

## What makes the Press-On Nail Guide a good portfolio example?

It has a clear customer problem, a custom page template, a dedicated Liquid section, merchant-editable content, responsive styling, and supporting JavaScript. It is practical e-commerce work rather than only a visual experiment.

## What makes the carousel sections risky?

They are visually strong but need extra testing. Carousel sections can have issues with keyboard access, screen readers, motion sensitivity, and mobile layout, so I would not claim they are fully polished until those checks are complete.

## How do you talk about unfinished or in-progress theme work?

I explain what was built and iterated, what files are involved, what I learned, and what needs QA or cleanup. I avoid claiming live impact or final results unless I have evidence.
