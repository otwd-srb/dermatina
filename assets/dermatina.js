// Leather rail on touch screens: the first tap opens a strip, the second follows its link.
document.addEventListener('click', (event) => {
  const strip = event.target.closest('[data-dm-rail] .dm-rail__strip');
  if (!strip || strip.classList.contains('dm-rail__strip--open')) return;
  if (!window.matchMedia('(hover: none)').matches) return;
  event.preventDefault();
  strip.parentElement.querySelector('.dm-rail__strip--open')?.classList.remove('dm-rail__strip--open');
  strip.classList.add('dm-rail__strip--open');
});

// Horizontal rows on small screens: progress bar, counter and arrows show that there is more to see.
customElements.define(
  'dm-scroller',
  class extends HTMLElement {
    connectedCallback() {
      this.row = this.querySelector('ul');
      this.prev = this.querySelector('[data-prev]');
      this.next = this.querySelector('[data-next]');
      if (!this.row || !this.next) return;
      this.prev.addEventListener('click', () => this.go(-1));
      this.next.addEventListener('click', () => this.go(1));
      this.row.addEventListener('scroll', () => this.update(), { passive: true });
      new ResizeObserver(() => this.update()).observe(this.row);
    }

    get step() {
      return this.row.firstElementChild.getBoundingClientRect().width;
    }

    go(direction) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.row.scrollBy({ left: direction * this.step, behavior: reduced ? 'auto' : 'smooth' });
    }

    update() {
      const { scrollLeft, scrollWidth, clientWidth } = this.row;
      const max = scrollWidth - clientWidth;
      const count = this.row.children.length;
      const progress = max > 0 ? Math.min(1, Math.max(0, scrollLeft / max)) : 0;
      const current = progress > 0.98 ? count : Math.min(count, Math.round(scrollLeft / this.step) + 1);
      const thumb = this.querySelector('[data-thumb]');
      thumb.style.width = `${100 / count}%`;
      thumb.style.transform = `translateX(${progress * (count - 1) * 100}%)`;
      const label = this.querySelector('[data-current]');
      if (label.textContent !== String(current)) label.textContent = current;
      this.prev.disabled = progress < 0.02;
      this.next.disabled = progress > 0.98;
    }
  }
);

// Newsletter pop-up. Opens once, after a set time on the site, and remembers the visitor's choice.
customElements.define(
  'dm-popup',
  class extends HTMLElement {
    connectedCallback() {
      this.dialog = this.querySelector('dialog');
      if (!this.dialog) return;
      const state = this.querySelector('[data-state]')?.dataset.state;

      this.querySelector('[data-close]').addEventListener('click', () => this.dialog.close());
      this.dialog.addEventListener('click', (event) => {
        if (event.target === this.dialog) this.dialog.close();
      });
      this.dialog.addEventListener('close', () => this.remember());
      this.dialog.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') this.dialog.close();
      });
      this.querySelector('[data-copy]')?.addEventListener('click', (event) => this.copy(event.currentTarget));

      if (window.Shopify?.designMode) {
        const inSection = (event) => event.target.contains(this);
        document.addEventListener('shopify:section:select', (event) => inSection(event) && this.open());
        document.addEventListener('shopify:section:deselect', (event) => inSection(event) && this.dialog.close());
        return;
      }

      if (state === 'success') {
        this.store('done', '1');
        this.open();
        return;
      }
      if (state === 'error' && window.location.hash === '#DmPopupForm') {
        this.open();
        return;
      }
      if (this.dataset.skip || this.read('done') || Number(this.read('until')) > Date.now()) return;
      if (this.read('shown', sessionStorage)) return;

      let start = Number(this.read('start', sessionStorage));
      if (!start) {
        start = Date.now();
        this.store('start', start, sessionStorage);
      }
      const wait = Number(this.dataset.delay) * 1000 - (Date.now() - start);
      this.timer = setTimeout(() => this.openWhenFree(), Math.max(1000, wait));
    }

    disconnectedCallback() {
      clearTimeout(this.timer);
    }

    // Wait while the visitor is typing or has the menu, search or cart open.
    openWhenFree() {
      const busy =
        document.body.matches('[class*="overflow-hidden"]') ||
        document.querySelector('.cart-notification.active, details[open] .search-modal') ||
        document.activeElement?.matches('input, textarea, select');
      if (busy) {
        this.timer = setTimeout(() => this.openWhenFree(), 3000);
        return;
      }
      this.store('shown', '1', sessionStorage);
      this.open();
    }

    open() {
      if (this.dialog.open) return;
      if (window.matchMedia('(min-width: 750px)').matches) this.dialog.showModal();
      else this.dialog.show();
    }

    remember() {
      if (window.Shopify?.designMode) return;
      this.store('until', Date.now() + Number(this.dataset.days) * 86400000);
    }

    async copy(button) {
      try {
        await navigator.clipboard.writeText(this.querySelector('[data-code]').textContent.trim());
        button.textContent = button.dataset.copied;
      } catch {
        window.getSelection().selectAllChildren(this.querySelector('[data-code]'));
      }
    }

    // Storage can be unavailable (private mode, blocked cookies).
    read(key, storage = localStorage) {
      try {
        return storage.getItem(`dm-popup-${key}`);
      } catch {
        return null;
      }
    }

    store(key, value, storage = localStorage) {
      try {
        storage.setItem(`dm-popup-${key}`, value);
      } catch {}
    }
  }
);
