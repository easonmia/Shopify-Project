const ROOT_SELECTOR = '[data-unime-promo]';
const instances = new Set();
let automaticOwner = null;

class UnimePromoPopup {
  constructor(root) {
    this.root = root;
    this.dialog = root.querySelector('[data-promo-dialog]');
    this.closeButton = root.querySelector('[data-promo-close]');
    this.declineButton = root.querySelector('[data-promo-decline]');
    this.teaser = root.querySelector('[data-promo-teaser]');
    this.teaserOpen = root.querySelector('[data-promo-teaser-open]');
    this.teaserClose = root.querySelector('[data-promo-teaser-close]');
    this.email = root.querySelector('[data-promo-email]');
    this.form = root.querySelector('.unime-promo-popup__form');
    this.submitButton = root.querySelector('[data-promo-submit]');
    this.loading = root.querySelector('[data-promo-loading]');
    this.success = root.querySelector('[data-promo-success]');
    this.error = root.querySelector('[data-promo-error]');
    this.storageKey = root.dataset.storageKey || 'unime-promo:welcome-10';
    this.delay = Number.parseInt(root.dataset.delay || '0', 10);
    this.frequency = root.dataset.frequency || 'week';
    this.closeOnBackdrop = root.dataset.closeOnBackdrop === 'true';
    this.designMode = root.dataset.designMode === 'true';
    this.controller = new AbortController();
    this.timer = null;
    this.restoreTarget = null;

    if (!this.dialog || !this.teaser || !this.closeButton || !this.teaserOpen || !this.teaserClose) return;

    instances.add(this);
    if (!automaticOwner) automaticOwner = this;
    this.bindEvents();
    this.setInitialState(this === automaticOwner);
  }

  get signal() {
    return this.controller.signal;
  }

  bindEvents() {
    this.closeButton.addEventListener('click', () => this.dialog.close(), { signal: this.signal });
    this.declineButton?.addEventListener('click', () => this.dialog.close(), { signal: this.signal });
    this.teaserOpen.addEventListener('click', () => this.open({ trigger: this.teaserOpen }), { signal: this.signal });
    this.teaserClose.addEventListener('click', () => this.dismissTeaser(), { signal: this.signal });
    this.dialog.addEventListener('close', () => this.handleClose(), { signal: this.signal });
    this.dialog.addEventListener(
      'click',
      (event) => {
        if (this.closeOnBackdrop && event.target === this.dialog) this.dialog.close();
      },
      { signal: this.signal }
    );

    this.form?.addEventListener(
      'submit',
      () => {
        this.form.setAttribute('aria-busy', 'true');
        if (this.submitButton) this.submitButton.disabled = true;
        if (this.loading) this.loading.hidden = false;
      },
      { signal: this.signal }
    );
  }

  setInitialState(canOpenAutomatically = false) {
    if (this.success) {
      this.writePersistentState('completed', Date.now());
      this.open({ focusTarget: this.success });
      return;
    }

    if (this.error) {
      this.open({ focusTarget: this.error || this.email });
      return;
    }

    if (!canOpenAutomatically) return;

    if (this.designMode) {
      this.open({ focusTarget: this.email });
      return;
    }

    if (this.readPersistentState('completed')) return;

    if (this.hasFrequencyState('popup-dismissed')) {
      if (!this.hasFrequencyState('teaser-dismissed')) this.showTeaser();
      return;
    }

    this.timer = window.setTimeout(() => this.open(), Math.max(0, this.delay));
  }

  open({ focusTarget = this.email, trigger = document.activeElement } = {}) {
    if (this.dialog.open) return;

    this.restoreTarget = trigger instanceof HTMLElement ? trigger : null;
    this.teaser.hidden = true;
    this.dialog.showModal();

    window.requestAnimationFrame(() => {
      focusTarget?.focus({ preventScroll: true });
    });
  }

  handleClose() {
    if (this.success) {
      this.teaser.hidden = true;
      this.restoreFocus();
      return;
    }

    if (!this.designMode) this.writeFrequencyState('popup-dismissed');

    if (!this.hasFrequencyState('teaser-dismissed')) {
      this.showTeaser();
      this.teaserOpen.focus({ preventScroll: true });
      return;
    }

    this.restoreFocus();
  }

  showTeaser() {
    if (this.readPersistentState('completed')) return;
    this.teaser.hidden = false;
  }

  dismissTeaser() {
    const focusTarget = this.getFocusTargetOutsideTeaser();
    this.teaser.hidden = true;
    if (!this.designMode) this.writeFrequencyState('teaser-dismissed');
    focusTarget?.focus({ preventScroll: true });
  }

  restoreFocus() {
    if (this.restoreTarget?.isConnected) this.restoreTarget.focus({ preventScroll: true });
  }

  getFocusTargetOutsideTeaser() {
    if (this.restoreTarget?.isConnected && !this.teaser.contains(this.restoreTarget)) return this.restoreTarget;

    const focusable = document.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    return Array.from(focusable).find((element) => !this.root.contains(element) && element.getClientRects().length > 0) || null;
  }

  frequencyDuration() {
    if (this.frequency === 'day') return 24 * 60 * 60 * 1000;
    if (this.frequency === 'week') return 7 * 24 * 60 * 60 * 1000;
    if (this.frequency === 'manual') return Number.POSITIVE_INFINITY;
    return 0;
  }

  frequencyStorage() {
    return this.frequency === 'session' ? window.sessionStorage : window.localStorage;
  }

  hasFrequencyState(name) {
    const storedAt = Number(this.readStorage(this.frequencyStorage(), name));
    if (!storedAt) return false;
    if (this.frequency === 'session' || this.frequency === 'manual') return true;
    return Date.now() - storedAt < this.frequencyDuration();
  }

  writeFrequencyState(name) {
    this.writeStorage(this.frequencyStorage(), name, Date.now());
  }

  readPersistentState(name) {
    return this.readStorage(window.localStorage, name);
  }

  writePersistentState(name, value) {
    this.writeStorage(window.localStorage, name, value);
  }

  readStorage(storage, name) {
    try {
      return storage.getItem(`${this.storageKey}:${name}`);
    } catch (_error) {
      return null;
    }
  }

  writeStorage(storage, name, value) {
    try {
      storage.setItem(`${this.storageKey}:${name}`, String(value));
      return true;
    } catch (_error) {
      return false;
    }
  }

  destroy() {
    window.clearTimeout(this.timer);
    this.controller.abort();
    if (this.dialog?.open) this.dialog.close();
    instances.delete(this);
    if (automaticOwner === this) {
      automaticOwner = Array.from(instances).find((instance) => instance.root.isConnected) || null;
      automaticOwner?.setInitialState(true);
    }
    delete this.root.dataset.promoInitialized;
  }
}

function initialize(root = document) {
  const candidates = root.matches?.(ROOT_SELECTOR) ? [root] : root.querySelectorAll(ROOT_SELECTOR);

  candidates.forEach((element) => {
    if (element.dataset.promoInitialized === 'true') return;
    element.dataset.promoInitialized = 'true';
    element.unimePromoPopup = new UnimePromoPopup(element);
  });
}

initialize();

document.addEventListener('shopify:section:load', (event) => initialize(event.target));
document.addEventListener('shopify:section:select', (event) => {
  const root = event.target.matches?.(ROOT_SELECTOR) ? event.target : event.target.querySelector(ROOT_SELECTOR);
  root?.unimePromoPopup?.open();
});
document.addEventListener('shopify:section:unload', (event) => {
  const root = event.target.matches?.(ROOT_SELECTOR) ? event.target : event.target.querySelector(ROOT_SELECTOR);
  root?.unimePromoPopup?.destroy();
});
