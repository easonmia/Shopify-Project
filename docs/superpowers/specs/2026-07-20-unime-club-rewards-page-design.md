# Unime Club Rewards Page Design

## Outcome

Build a public, state-neutral Unime Club marketing page that follows the supplied desktop reference while keeping LoyaltyLion as the sole owner of balances, enrollment, redemption, referral links, and account-specific activity.

## Architecture

The page uses seven independent Shopify sections assembled by `templates/page.unime-club.json`. Each section owns its markup, scoped styles, schema, responsive layout, and empty states. Header, announcement bar, footer, account components, LoyaltyLion SDK/app blocks, and global theme behavior remain untouched.

## Verified Marketing Values

- Make a purchase: 5 points per completed purchase.
- Join the program: 100 points.
- Visit the online shop: 5 points, limited to once per week.
- Birthday: 150 points.
- Refer a friend: 200 points after the referred customer's qualifying purchase.
- Referral qualification: NZ$10 minimum spend; 0-day approval period in the supplied LoyaltyLion configuration.
- Referred friend offer: 10% off the first qualifying purchase, with a NZ$10 minimum spend.
- NZ$5 voucher: 500 points.
- NZ$10 voucher: 1,000 points.

Review rewards, photo-review rewards, points expiry, returns/refunds behavior, and discount stacking are not confirmed. The default page must not assert values or rules for them.

## Sections

1. `unime-club-hero`: split copy/image hero, one H1, Join and Sign-in actions, mobile image order setting.
2. `unime-club-how-it-works`: four step blocks for Join, Earn, Redeem, Enjoy.
3. `unime-club-program-overview`: verified earning rows and two verified voucher examples in one responsive two-column composition.
4. `unime-club-member-benefits`: three editable image cards.
5. `unime-club-referral`: editable referral introduction with no customer-specific referral URL or code.
6. `unime-club-faq`: native `details`/`summary` blocks and policy-safe answers.
7. `unime-club-final-cta`: Join and Sign-in actions in a burgundy banner.

## Links

Join and Sign-in actions use the theme's existing customer-account route pattern: `routes.storefront_login_url` for logged-out storefront visitors and `routes.account_url` for logged-in visitors or Theme Editor preview. View-points and referral actions accept an editable URL; when blank, they use the same account fallback. No customer-account domain or LoyaltyLion extension ID is hardcoded.

## Images

All content photography is controlled by `image_picker`. Optional mobile images fall back to the desktop image. When an image is absent, the media wrapper is not rendered and the content reflows to the available width—no broken image, generic placeholder, or empty fixed-height box. The supplied page screenshot may be used as a visual cropping guide, but screenshot crops are not hardcoded as Theme Editor defaults because image-picker values cannot safely reference local theme assets.

## Accessibility And Responsive Behavior

- One H1 in the hero; subsequent section headings use H2 and card/step headings use H3.
- Semantic lists for steps, earning rules, rewards, and benefits.
- FAQ uses keyboard-native `details`/`summary` controls.
- Visible `:focus-visible` states and minimum 44px CTA targets.
- Desktop layouts collapse without horizontal scrolling at tablet/mobile widths.
- Missing images and long content reflow rather than clip.
- No animation JavaScript; reduced-motion users receive no forced transitions.

## Safety Boundary

Work is local to `feature/rewards-page` in the isolated `uni-horizon-nails-rewards-page` worktree. No Push, PR, Shopify upload, unpublished-theme overwrite, Theme Editor change, or live publish is part of implementation. No further Commit is permitted without separate approval.
