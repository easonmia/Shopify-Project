import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = async (path) => {
  try {
    return await readFile(new URL(`../${path}`, import.meta.url), 'utf8');
  } catch (error) {
    if (error?.code === 'ENOENT') return '';
    throw error;
  }
};

const requiredRewardSettings = [
  'unime_cart_reward_enabled',
  'unime_cart_drawer_title',
  'unime_cart_shipping_label',
  'unime_cart_shipping_value',
  'unime_cart_reward_threshold',
  'unime_cart_reward_label',
  'unime_cart_reward_before_message',
  'unime_cart_reward_empty_message',
  'unime_cart_reward_success_message',
  'unime_cart_reward_show_percentage',
  'unime_cart_reward_show_icon',
  'unime_cart_reward_show_success_icon',
  'unime_cart_reward_panel_background',
  'unime_cart_reward_text_color',
  'unime_cart_reward_border_color',
  'unime_cart_reward_track_color',
  'unime_cart_reward_fill_color',
  'unime_cart_reward_icon_color',
  'unime_cart_reward_success_icon_color',
  'unime_cart_reward_glow_color',
  'unime_cart_reward_glow_enabled',
  'unime_cart_reward_glow_intensity',
  'unime_cart_reward_animation_duration',
  'unime_cart_reward_glow_spread',
  'unime_cart_reward_glow_opacity',
  'unime_cart_reward_keep_glow',
  'unime_cart_reward_light_sweep',
  'unime_cart_reward_panel_padding',
  'unime_cart_reward_border_radius',
  'unime_cart_reward_bar_height',
  'unime_cart_reward_top_spacing',
  'unime_cart_reward_bottom_spacing',
  'unime_cart_reward_text_alignment',
  'unime_cart_reward_mobile_text_size',
];

const requiredRecommendationSettings = [
  'unime_cart_recommendations_enabled',
  'unime_cart_recommendations_heading',
  'unime_cart_recommendations_view_all_text',
  'unime_cart_recommendations_view_all_link',
  'unime_cart_recommendation_products',
  'unime_cart_recommendation_collection',
  'unime_cart_recommendations_max_products',
  'unime_cart_recommendations_quick_add',
  'unime_cart_recommendations_show_price',
  'unime_cart_recommendations_hide_in_cart',
  'unime_cart_recommendations_desktop_columns',
  'unime_cart_recommendations_mobile_card_width',
  'unime_cart_recommendations_background',
  'unime_cart_recommendations_text_color',
  'unime_cart_recommendations_button_color',
  'unime_cart_recommendations_border_color',
  'unime_cart_recommendations_spacing',
];

test('existing cart drawer is enhanced without adding a duplicate drawer', async () => {
  const source = await read('snippets/header-actions.liquid');
  const drawerDialogs = source.match(/<dialog\b[\s\S]*?class="cart-drawer__dialog/g) ?? [];

  assert.equal(drawerDialogs.length, 1);
  assert.match(source, /class="cart-drawer unime-cart-drawer"/);
  assert.match(source, /unime-cart-drawer\.css/);
  assert.match(source, /data-quantity-debounce="120"/);
  assert.match(source, /render 'unime-cart-threshold'/);
  assert.match(source, /render 'unime-cart-recommendations'/);
  assert.match(source, /render 'cart-summary', drawer_context: 'drawer'/);
});

test('drawer header shows a compact French-style title without the cart count', async () => {
  const source = await read('snippets/header-actions.liquid');
  const css = await read('assets/unime-cart-drawer.css');

  assert.match(source, /class="cart-drawer__heading"/);
  assert.doesNotMatch(source, /class="cart-drawer__heading visually-hidden"/);
  assert.match(source, /{{ settings\.unime_cart_drawer_title \| escape }}/);
  assert.doesNotMatch(source, /unime-cart-drawer__count/);
  assert.doesNotMatch(source, /\(\{\{\s*cart\.item_count\s*\}\}\)/);
  assert.match(
    css,
    /\.unime-cart-drawer \.cart-drawer__heading\s*\{[^}]*font-family:\s*"Playfair Display"[^}]*font-size:\s*clamp\(22px,\s*4vw,\s*26px\)[^}]*line-height:\s*1/
  );
  assert.match(
    css,
    /\.unime-cart-drawer \.cart-drawer__header\s*\{[^}]*background:\s*var\(--unime-cart-drawer-background\)/
  );
});

test('threshold uses Shopify cart subunits and exposes all three accessible states', async () => {
  const source = await read('snippets/unime-cart-threshold.liquid');

  assert.match(source, /settings\.unime_cart_reward_threshold\s*\|\s*times:\s*100/);
  assert.match(source, /cart\.total_price/);
  assert.match(source, /\|\s*at_least:\s*0/);
  assert.match(source, /\|\s*at_most:\s*100/);
  assert.match(source, /replace:\s*'\{\{ amount \}\}'/);
  assert.match(source, /role="progressbar"/);
  assert.match(source, /aria-valuemin="0"/);
  assert.match(source, /aria-valuemax="100"/);
  assert.match(source, /aria-valuenow="\{\{\s*percentage\s*\}\}"/);
  assert.match(source, /aria-live="polite"/);
  assert.match(source, /unime-cart-threshold--empty/);
  assert.match(source, /unime-cart-threshold--progress/);
  assert.match(source, /unime-cart-threshold--unlocked/);
  assert.match(source, /money_with_currency|money/);
});

test('unlocked glow persists with a strong layered halo and fades when the reward is lost', async () => {
  const javascript = await read('assets/cart-drawer.js');
  const css = await read('assets/unime-cart-drawer.css');
  const threshold = await read('snippets/unime-cart-threshold.liquid');
  const schema = JSON.parse(await read('config/settings_schema.json'));
  const rewardGroup = schema.find((group) => group.name === 'Cart reward progress');
  const keepGlow = rewardGroup.settings.find((setting) => setting.id === 'unime_cart_reward_keep_glow');

  assert.match(javascript, /const thresholdStates = new Map\(\)/);
  assert.match(javascript, /customElements\.define\('unime-cart-threshold'/);
  assert.match(javascript, /previousReached === false && reached === true/);
  assert.match(javascript, /classList\.add\('is-unlocking'\)/);
  assert.match(javascript, /classList\.remove\('is-unlocking'\)/);
  assert.match(javascript, /previousReached === true && reached === false/);
  assert.match(javascript, /classList\.add\('is-glow-exiting'\)/);
  assert.match(javascript, /prefers-reduced-motion:\s*reduce/);
  assert.match(
    threshold,
    /reached and settings\.unime_cart_reward_glow_enabled and settings\.unime_cart_reward_keep_glow[\s\S]*has-persistent-glow/
  );
  assert.equal(keepGlow?.default, true);
  assert.match(css, /\.unime-cart-threshold\.is-unlocking/);
  assert.match(css, /\.unime-cart-threshold\.is-unlocking \.unime-cart-threshold__panel\s*\{[^}]*box-shadow:/);
  assert.match(css, /\.unime-cart-threshold\.has-persistent-glow/);
  assert.match(css, /animation:\s*unime-cart-threshold-breathe[\s\S]*infinite/);
  const persistentGlowRule = css.match(
    /\.unime-cart-threshold\.has-persistent-glow \.unime-cart-threshold__panel\s*\{([\s\S]*?)\n\}/
  )?.[1];
  assert.ok(persistentGlowRule, 'persistent glow rule is required');
  assert.equal(
    persistentGlowRule.match(/color-mix\(/g)?.length,
    5,
    'persistent glow should use a rose-gold border plus four shadow layers'
  );
  assert.match(persistentGlowRule, /glow-spread\)\s*\*\s*4\)/);
  assert.match(css, /@keyframes unime-cart-threshold-breathe[\s\S]*glow-spread\)\s*\*\s*4\.4\)/);
  assert.match(css, /\.unime-cart-threshold\.is-glow-exiting/);
  assert.match(css, /transition:[\s\S]*box-shadow[\s\S]*1200ms/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test('drawer item and simplified summary changes are isolated by drawer context', async () => {
  const products = await read('snippets/cart-products.liquid');
  const summary = await read('snippets/cart-summary.liquid');

  assert.match(products, /drawer_context == 'drawer'/);
  assert.match(products, /unime-cart-item/);
  assert.match(products, /cart-items__variant-label/);
  assert.match(summary, /@param \{string\} \[drawer_context\]/);
  assert.doesNotMatch(summary, /unime-cart-summary__row/);
  assert.doesNotMatch(summary, /cart\.items_subtotal_price/);
  assert.match(summary, /unless drawer_context == 'drawer'[\s\S]*cart-actions/);
  assert.match(summary, /unless drawer_context == 'drawer'[\s\S]*cart__summary-discounts/);
  assert.match(summary, /cart-drawer-component\/close/);
});

test('drawer quantity updates use a shorter debounce and morph only cart content', async () => {
  const cartItems = await read('assets/component-cart-items.js');

  assert.match(cartItems, /dataset\.quantityDebounce/);
  assert.match(cartItems, /debounce\(this\.#onQuantityChange,\s*quantityDebounce\)/);
  assert.match(cartItems, /import \{ morph \} from '@theme\/morph'/);
  assert.match(cartItems, /newSectionDocument\.querySelector\('cart-items-component'\)/);
  assert.match(cartItems, /morph\(this,\s*newCartItemsComponent\)/);
  assert.match(
    cartItems,
    /currentDialog\.classList\.toggle\('cart-drawer--empty',\s*newDialog\.classList\.contains\('cart-drawer--empty'\)\)/
  );
  assert.match(cartItems, /morphSection\(this\.sectionId,\s*sectionHTML\)/);
});

test('recommendations use merchant resources, filter cart products, and render a dedicated variant drawer trigger', async () => {
  const source = await read('snippets/unime-cart-recommendations.liquid');

  assert.match(source, /settings\.unime_cart_recommendation_products/);
  assert.match(source, /settings\.unime_cart_recommendation_collection\.products/);
  assert.match(source, /cart_item\.product\.id == product\.id/);
  assert.match(source, /settings\.unime_cart_recommendations_hide_in_cart/);
  assert.doesNotMatch(source, /render 'quick-add'/);
  assert.match(source, /data-unime-product-drawer-trigger/);
  assert.match(source, /<template[\s\S]*unime-cart-product-template/);
  assert.match(source, /product\.options_with_values/);
  assert.match(source, /product\.variants/);
  assert.match(source, /\{%-?\s*form 'product',\s*product/);
  assert.match(source, /settings\.unime_cart_recommendations_max_products/);
  assert.match(source, /unime-cart-recommendations__grid/);
});

test('product separators use the burgundy cart accent instead of the neutral theme border', async () => {
  const css = await read('assets/unime-cart-drawer.css');
  const itemRule = css.match(/\.unime-cart-drawer \.unime-cart-item\s*\{([\s\S]*?)\n\}/)?.[1];

  assert.ok(itemRule, 'cart item rule is required');
  assert.match(itemRule, /border-bottom:\s*1px solid color-mix\(/);
  assert.match(itemRule, /var\(--unime-cart-accent\)/);
  assert.doesNotMatch(itemRule, /var\(--color-border-rgb\)/);
});

test('Choose closes the cart before opening a dedicated product drawer and restores the cart on close', async () => {
  const drawer = await read('snippets/header-actions.liquid');
  const recommendations = await read('snippets/unime-cart-recommendations.liquid');
  const controller = await read('assets/unime-cart-product-drawer.js');

  assert.match(drawer, /unime-cart-product-drawer\.js/);
  assert.match(drawer, /<unime-cart-product-drawer/);
  assert.match(drawer, /class="unime-cart-product-drawer__dialog/);
  assert.match(drawer, /ref="content"/);
  assert.match(recommendations, /data-unime-product-option-label/);
  assert.match(controller, /class UnimeCartProductDrawer extends DialogComponent/);
  assert.match(controller, /data-unime-product-drawer-trigger/);
  assert.match(controller, /#handleOptionLabelClick/);
  assert.match(controller, /label\.control/);
  assert.match(controller, /input\.dispatchEvent\(new Event\('change',\s*\{\s*bubbles:\s*true\s*\}\)\)/);
  assert.match(controller, /await this\.#sourceCartDrawer\.closeDialog\(\)/);
  assert.match(controller, /this\.showDialog\(\)/);
  assert.match(controller, /DialogCloseEvent\.eventName/);
  assert.match(controller, /ThemeEvents\.cartUpdate/);
  assert.match(controller, /scrollTop = this\.#sourceScrollTop/);
  assert.match(controller, /customElements\.define\('unime-cart-product-drawer'/);
});

test('native cart auto-open waits while the product selection drawer is active', async () => {
  const cartController = await read('assets/cart-drawer.js');

  assert.match(cartController, /unime-cart-product-drawer dialog\[open\]/);
});

test('recommendation and product drawer buttons use smooth hover motion with a reduced-motion fallback', async () => {
  const css = await read('assets/unime-cart-drawer.css');

  assert.match(
    css,
    /\.unime-cart-recommendations__choose-button[\s\S]*transition-property:\s*color,\s*background-color,\s*border-color,\s*box-shadow,\s*translate/
  );
  assert.match(css, /\.unime-cart-recommendations__choose-button:is\(:hover,\s*:focus-visible\)/);
  assert.match(css, /\.unime-cart-product-drawer__submit:is\(:hover,\s*:focus-visible\)/);
  assert.match(css, /cubic-bezier\(0\.22,\s*1,\s*0\.36,\s*1\)/);
  assert.match(
    css,
    /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.unime-cart-recommendations__choose-button[\s\S]*transition:\s*none/
  );
});

test('recommendations refill empty slots with unique available products outside the cart', async () => {
  const source = await read('snippets/unime-cart-recommendations.liquid');
  const drawer = await read('snippets/header-actions.liquid');
  const css = await read('assets/unime-cart-drawer.css');

  assert.match(source, /assign all_products_fallback = collections\['all'\]\.products/);
  assert.match(source, /assign fallback_products = all_products_fallback/);
  assert.match(
    source,
    /assign fallback_products = settings\.unime_cart_recommendation_collection\.products\s*\|\s*concat: all_products_fallback/
  );
  assert.match(source, /assign recommendation_candidates = recommendation_products \| concat: fallback_products/);
  assert.match(source, /for product in recommendation_candidates limit: 50/);
  assert.match(source, /unless product\.available[\s\S]*assign product_can_render = false/);
  assert.match(source, /rendered_product_ids contains product_key/);
  assert.match(source, /cart_item\.product\.id == product\.id[\s\S]*assign product_can_render = false/);
  assert.match(source, /assign rendered_product_ids = rendered_product_ids \| append: product\.id \| append: '\|'/);
  assert.doesNotMatch(source, /show_cart_products_as_fallback/);
  assert.match(css, /\.unime-cart-recommendations\s*\{[^}]*flex:\s*0 0 auto/);

  const summaryPosition = drawer.indexOf("render 'cart-summary', drawer_context: 'drawer'");
  const recommendationsPosition = drawer.indexOf("render 'unime-cart-recommendations'");
  assert.ok(summaryPosition >= 0);
  assert.ok(recommendationsPosition > summaryPosition);
});

test('theme editor exposes both complete cart drawer setting groups', async () => {
  const schema = JSON.parse(await read('config/settings_schema.json'));
  const rewardGroup = schema.find((group) => group.name === 'Cart reward progress');
  const recommendationGroup = schema.find((group) => group.name === 'Cart drawer recommendations');

  assert.ok(rewardGroup, 'Cart reward progress settings group is required');
  assert.ok(recommendationGroup, 'Cart drawer recommendations settings group is required');

  const rewardIds = rewardGroup.settings.map((setting) => setting.id).filter(Boolean);
  const recommendationIds = recommendationGroup.settings.map((setting) => setting.id).filter(Boolean);

  for (const id of requiredRewardSettings) assert.ok(rewardIds.includes(id), `missing reward setting ${id}`);
  for (const id of requiredRecommendationSettings) {
    assert.ok(recommendationIds.includes(id), `missing recommendation setting ${id}`);
  }

  assert.equal(
    recommendationGroup.settings.find((setting) => setting.id === 'unime_cart_recommendation_products')?.type,
    'product_list'
  );
  assert.equal(
    recommendationGroup.settings.find((setting) => setting.id === 'unime_cart_recommendation_collection')?.type,
    'collection'
  );
});

test('visible drawer labels are merchant editable with reference defaults', async () => {
  const schema = JSON.parse(await read('config/settings_schema.json'));
  const rewardGroup = schema.find((group) => group.name === 'Cart reward progress');
  const defaults = Object.fromEntries(
    rewardGroup.settings.filter((setting) => setting.id).map((setting) => [setting.id, setting.default])
  );

  assert.equal(defaults.unime_cart_drawer_title, 'Your Cart');
  assert.equal(defaults.unime_cart_shipping_label, 'Shipping');
  assert.equal(defaults.unime_cart_shipping_value, 'Calculated at checkout');
  assert.equal(defaults.unime_cart_reward_empty_message, 'Spend {{ amount }} to unlock complimentary NZ shipping.');
  assert.equal(defaults.unime_cart_reward_success_message, 'Complimentary NZ shipping is now yours.');
});

test('custom CSS stays scoped and defines desktop and mobile recommendation layouts', async () => {
  const css = await read('assets/unime-cart-drawer.css');

  assert.match(css, /--unime-cart-drawer-background:\s*#fff8f4/);
  assert.match(css, /background:\s*var\(--unime-cart-drawer-background\)/);
  assert.match(css, /\.unime-cart-drawer\s+\.unime-cart-item/);
  assert.match(css, /\.unime-cart-recommendations__grid/);
  assert.match(css, /grid-template-columns:\s*repeat\(var\(--unime-cart-recommendations-columns\),\s*minmax\(0,\s*1fr\)\)/);
  assert.match(css, /grid-auto-columns:\s*var\(--unime-cart-recommendations-mobile-width\)/);
  assert.doesNotMatch(css, /(?:^|\n)\s*(?:button|img|h2|input)\s*\{/);
});
