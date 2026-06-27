# Footer / Club / Social

- Original sections: `sections/section-unime-footer.liquid`, `sections/section-unime-club-social.liquid`
- Related snippet: `snippets/icon.liquid`
- Library status: reference original production files only.

## Section Purpose

These sections support Unime Nails brand footer, social, and community/club content.

## Where It Is Used

Footer placement and club/social placement should be confirmed in the Shopify theme editor.

## User Problem It Solves

The footer and club/social areas help customers find important links, brand channels, and community content.

## Design Role In The Unime Nails Brand

They carry important brand trust and navigation signals near the end of the customer journey.

## Key Shopify Features Used

- Section schema.
- Blocks/settings.
- Icon snippet rendering.
- Inline CSS and JavaScript in the footer section.

## Liquid Concepts Used

- Section settings.
- Blocks.
- Snippet rendering.
- Conditional content.

## CSS / Responsive Behaviour

Both sections have high layout complexity. The footer is a global system and should be edited carefully.

## JavaScript Behaviour

`section-unime-footer.liquid` includes JavaScript behaviour inside the section file.

## Theme Editor Settings

The footer exposes 54 settings and 1 block type. The club/social section exposes 58 settings.

## Accessibility Notes

Check link labels, social icon labels, focus states, heading order, and newsletter/signup form accessibility if present.

## Performance Notes

Global footer scripts and styles should stay lightweight because they may load across many pages.

## Known Issues

Future footer changes require explicit approval because footer edits affect the whole storefront.

## Future Improvements

- Document every footer setting group.
- Capture desktop/mobile footer screenshots.
- Check all links and icon labels.

## Portfolio Value

High, but present carefully because global systems carry more risk.

## CV Bullet Point Draft

Documented and iterated custom Shopify footer and community sections with merchant-editable settings, responsive layout, and reusable icon rendering.
