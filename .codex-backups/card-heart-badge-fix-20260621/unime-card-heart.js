import { ThemeEvents } from '@theme/events';

const HEART_SELECTOR = '[data-unime-card-heart]';
const ACTIVE_DURATION = 1800;

/**
 * @param {Element | null} element
 * @returns {element is HTMLElement}
 */
const isElement = (element) => element instanceof HTMLElement;

/**
 * @param {HTMLElement} trigger
 */
const activateHeart = (trigger) => {
  trigger.classList.add('is-active');
  trigger.setAttribute('aria-pressed', 'true');
  trigger.dataset.added = 'true';

  window.setTimeout(() => {
    trigger.removeAttribute('data-added');
  }, ACTIVE_DURATION);
};

/**
 * @param {HTMLElement} trigger
 */
const openQuickAddOrProduct = (trigger) => {
  const productCard = trigger.closest('product-card');
  const quickAddButton = productCard?.querySelector('.quick-add__button--choose');

  if (quickAddButton instanceof HTMLButtonElement && !quickAddButton.disabled) {
    trigger.classList.add('is-pending');
    quickAddButton.click();

    window.setTimeout(() => {
      trigger.classList.remove('is-pending');
    }, 700);

    return;
  }

  const { productUrl } = trigger.dataset;

  if (productUrl) {
    window.location.href = productUrl;
  }
};

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target : null;
  const trigger = target?.closest(HEART_SELECTOR);

  if (!isElement(trigger)) return;

  const mode = trigger.dataset.unimeCardHeartMode;

  if (mode === 'choose') {
    event.preventDefault();
    event.stopPropagation();
    openQuickAddOrProduct(trigger);
  }
});

document.addEventListener(ThemeEvents.cartUpdate, (event) => {
  const detail = event.detail || {};
  const didError = detail.data?.didError;

  if (didError) return;

  const sourceId = detail.sourceId?.toString();
  const variantId = detail.data?.variantId?.toString() || sourceId;
  const productId = detail.data?.productId?.toString();

  document.querySelectorAll(HEART_SELECTOR).forEach((trigger) => {
    if (!isElement(trigger)) return;

    const matchesVariant = variantId && trigger.dataset.variantId === variantId;
    const matchesProduct = productId && trigger.dataset.productId === productId;

    if (matchesVariant || matchesProduct) {
      activateHeart(trigger);
    }
  });
});
