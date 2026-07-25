import { DialogComponent, DialogOpenEvent } from '@theme/dialog';
import { CartAddEvent } from '@theme/events';

const thresholdStates = new Map();

/**
 * A custom element that manages a cart drawer.
 *
 * @typedef {object} Refs
 * @property {HTMLDialogElement} dialog - The dialog element.
 *
 * @extends {DialogComponent}
 */
class CartDrawerComponent extends DialogComponent {
  /** @type {number} */
  #summaryThreshold = 0.5;

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener(CartAddEvent.eventName, this.#handleCartAdd);
    this.addEventListener(DialogOpenEvent.eventName, this.#updateStickyState);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener(CartAddEvent.eventName, this.#handleCartAdd);
    this.removeEventListener(DialogOpenEvent.eventName, this.#updateStickyState);
  }

  #handleCartAdd = () => {
    if (document.querySelector('unime-cart-product-drawer dialog[open]')) return;

    if (this.hasAttribute('auto-open')) {
      this.showDialog();
    }
  };

  open() {
    this.showDialog();

    /**
     * Close cart drawer when installments CTA is clicked to avoid overlapping dialogs
     */
    customElements.whenDefined('shopify-payment-terms').then(() => {
      const installmentsContent = document.querySelector('shopify-payment-terms')?.shadowRoot;
      const cta = installmentsContent?.querySelector('#shopify-installments-cta');
      cta?.addEventListener('click', this.closeDialog, { once: true });
    });
  }

  close() {
    this.closeDialog();
  }

  #updateStickyState() {
    const { dialog } = /** @type {Refs} */ (this.refs);
    if (!dialog) return;

    if (this.classList.contains('unime-cart-drawer')) {
      dialog.setAttribute('cart-summary-sticky', 'false');
      return;
    }

    // Refs do not cross nested `*-component` boundaries (e.g., `cart-items-component`), so we query within the dialog.
    const content = dialog.querySelector('.cart-drawer__content');
    const summary = dialog.querySelector('.cart-drawer__summary');

    if (!content || !summary) {
      // Ensure the dialog doesn't get stuck in "unsticky" mode when summary disappears (e.g., empty cart).
      dialog.setAttribute('cart-summary-sticky', 'false');
      return;
    }

    const drawerHeight = dialog.getBoundingClientRect().height;
    const summaryHeight = summary.getBoundingClientRect().height;
    const ratio = summaryHeight / drawerHeight;
    dialog.setAttribute('cart-summary-sticky', ratio > this.#summaryThreshold ? 'false' : 'true');
  }
}

if (!customElements.get('cart-drawer-component')) {
  customElements.define('cart-drawer-component', CartDrawerComponent);
}

class UnimeCartThreshold extends HTMLElement {
  static observedAttributes = ['data-reached'];

  /** @type {number | undefined} */
  #animationTimeout;

  /** @type {number | undefined} */
  #exitTimeout;

  connectedCallback() {
    this.#sync(true);
  }

  disconnectedCallback() {
    if (this.#animationTimeout) window.clearTimeout(this.#animationTimeout);
    if (this.#exitTimeout) window.clearTimeout(this.#exitTimeout);
  }

  /**
   * @param {string} name
   * @param {string | null} oldValue
   */
  attributeChangedCallback(name, oldValue) {
    if (name !== 'data-reached' || oldValue === null || !this.isConnected) return;
    this.#sync(true);
  }

  /**
   * @param {boolean} allowAnimation
   */
  #sync(allowAnimation) {
    const key = this.dataset.thresholdKey || 'cart-drawer';
    const reached = this.dataset.reached === 'true';
    const previousReached = thresholdStates.get(key);
    const glowEnabled = this.dataset.glowEnabled === 'true';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    thresholdStates.set(key, reached);

    if (!reached) {
      this.classList.remove('is-unlocking');
      if (this.#animationTimeout) window.clearTimeout(this.#animationTimeout);
      if (previousReached === true && reached === false && glowEnabled && !reducedMotion) {
        this.classList.add('is-glow-exiting');
        if (this.#exitTimeout) window.clearTimeout(this.#exitTimeout);
        this.#exitTimeout = window.setTimeout(() => {
          this.classList.remove('is-glow-exiting');
        }, 1200);
      }
      return;
    }

    this.classList.remove('is-glow-exiting');
    if (this.#exitTimeout) window.clearTimeout(this.#exitTimeout);

    if (allowAnimation && glowEnabled && !reducedMotion && previousReached === false && reached === true) {
      const duration = Number.parseInt(this.dataset.animationDuration || '1000', 10);
      this.classList.add('is-unlocking');
      if (this.#animationTimeout) window.clearTimeout(this.#animationTimeout);
      this.#animationTimeout = window.setTimeout(() => {
        this.classList.remove('is-unlocking');
      }, Number.isFinite(duration) ? duration : 1000);
    }
  }
}

if (!customElements.get('unime-cart-threshold')) {
  customElements.define('unime-cart-threshold', UnimeCartThreshold);
}
