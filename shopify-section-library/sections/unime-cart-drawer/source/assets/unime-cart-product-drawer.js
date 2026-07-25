import { DialogComponent, DialogCloseEvent } from '@theme/dialog';
import { ThemeEvents } from '@theme/events';

class UnimeCartProductDrawer extends DialogComponent {
  #abortController = new AbortController();

  #sourceCartDrawer = null;

  #sourceScrollTop = 0;

  #restoreSourceCart = false;

  connectedCallback() {
    super.connectedCallback();

    const { signal } = this.#abortController;
    document.addEventListener('click', this.#handleTrigger, { signal });
    this.addEventListener('click', this.#handleOptionLabelClick, { signal });
    this.addEventListener('change', this.#handleOptionChange, { signal });
    this.addEventListener(ThemeEvents.cartUpdate, this.#handleCartUpdate, { signal });
    this.addEventListener(DialogCloseEvent.eventName, this.#restoreCart, { signal });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.#abortController.abort();
  }

  #handleTrigger = (event) => {
    if (!(event.target instanceof Element)) return;

    const trigger = event.target.closest('[data-unime-product-drawer-trigger]');
    if (!(trigger instanceof HTMLButtonElement)) return;

    event.preventDefault();
    this.#openFromTrigger(trigger);
  };

  async #openFromTrigger(trigger) {
    const { productTemplate: templateId } = trigger.dataset;
    const template = templateId ? document.getElementById(templateId) : null;
    if (!(template instanceof HTMLTemplateElement)) return;

    const { content } = this.refs;
    if (!(content instanceof HTMLElement)) return;

    this.#sourceCartDrawer = trigger.closest('cart-drawer-component');
    const sourceScrollContainer = this.#sourceCartDrawer?.querySelector('.cart-drawer__content');
    this.#sourceScrollTop = sourceScrollContainer instanceof HTMLElement ? sourceScrollContainer.scrollTop : 0;
    this.#restoreSourceCart = true;

    content.replaceChildren(template.content.cloneNode(true));

    const product = content.querySelector('[data-unime-cart-product]');
    if (product instanceof HTMLElement) UnimeCartProductDrawer.#updateSelectedVariant(product);

    const sourceDialog = this.#sourceCartDrawer?.querySelector('.cart-drawer__dialog');
    if (this.#sourceCartDrawer instanceof DialogComponent && sourceDialog instanceof HTMLDialogElement) {
      if (sourceDialog.open) await this.#sourceCartDrawer.closeDialog();
    }

    this.showDialog();
  }

  #handleOptionChange = (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    if (!this.contains(event.target)) return;
    if (!event.target.matches('[data-unime-product-option]')) return;

    const product = event.target.closest('[data-unime-cart-product]');
    if (product instanceof HTMLElement) UnimeCartProductDrawer.#updateSelectedVariant(product);
  };

  #handleOptionLabelClick = (event) => {
    if (!(event.target instanceof Element)) return;

    const label = event.target.closest('[data-unime-product-option-label]');
    if (!(label instanceof HTMLLabelElement) || !this.contains(label)) return;

    const input = label.control;
    if (!(input instanceof HTMLInputElement) || input.checked) return;

    event.preventDefault();
    input.checked = true;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  };

  static #updateSelectedVariant(product) {
    const optionInputs = Array.from(product.querySelectorAll('[data-unime-product-option]:checked'));
    optionInputs.sort(
      (first, second) => Number(first.dataset.optionPosition || 0) - Number(second.dataset.optionPosition || 0)
    );
    const selectedOptions = optionInputs.map((input) => input.value);

    const variantsElement = product.querySelector('[data-unime-product-variants]');
    if (!(variantsElement instanceof HTMLScriptElement)) return;

    let variants = [];
    try {
      variants = JSON.parse(variantsElement.textContent || '[]');
    } catch {
      variants = [];
    }

    const selectedVariant = variants.find(
      (variant) =>
        Array.isArray(variant.options) &&
        variant.options.length === selectedOptions.length &&
        variant.options.every((option, index) => option === selectedOptions[index])
    );

    const variantInput = product.querySelector('input[ref="variantId"]');
    const submitButton = product.querySelector('[ref="addToCartButton"]');
    const price = product.querySelector('[data-unime-product-price]');
    const image = product.querySelector('.unime-cart-product-drawer__image');
    const canAdd = Boolean(selectedVariant?.available);

    if (variantInput instanceof HTMLInputElement) {
      variantInput.value = selectedVariant?.id?.toString() || '';
      variantInput.disabled = !canAdd;
    }

    if (submitButton instanceof HTMLButtonElement) submitButton.disabled = !canAdd;
    if (price instanceof HTMLElement && selectedVariant?.price) price.textContent = selectedVariant.price;

    if (image instanceof HTMLImageElement) {
      if (!image.dataset.originalSrc) image.dataset.originalSrc = image.currentSrc || image.src;
      image.src = selectedVariant?.image || image.dataset.originalSrc;
      image.removeAttribute('srcset');
    }
  }

  #handleCartUpdate = (event) => {
    if (!(event.target instanceof Node) || !this.contains(event.target)) return;
    if (event.detail?.data?.didError || !this.refs.dialog.open) return;

    this.closeDialog();
  };

  #restoreCart = () => {
    if (!this.#restoreSourceCart || !(this.#sourceCartDrawer instanceof DialogComponent)) return;

    this.#restoreSourceCart = false;
    this.#sourceCartDrawer.showDialog();

    requestAnimationFrame(() => {
      const scrollContainer = this.#sourceCartDrawer?.querySelector('.cart-drawer__content');
      if (scrollContainer instanceof HTMLElement) scrollContainer.scrollTop = this.#sourceScrollTop;
    });
  };
}

if (!customElements.get('unime-cart-product-drawer')) {
  customElements.define('unime-cart-product-drawer', UnimeCartProductDrawer);
}
