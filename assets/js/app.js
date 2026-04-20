/**
 * ============================================================================
 * LAY LINE — Twilight Theme JavaScript
 * ============================================================================
 * تفاعلات الواجهة الأمامية:
 *  1. قائمة الجوال (Mobile menu toggle)
 *  2. تأثير الهيدر عند السكرول
 *  3. معرض صور المنتج (Product gallery)
 *  4. تبديل المقاسات والألوان
 *  5. محدّد الكمية
 *  6. Intersection Observer — Fade-in
 *  7. تحديث عداد السلة
 *  8. فلتر المنتجات (جوال)
 *  9. Tabs
 *  10. FAQ Accordion
 *  11. Offers Slider
 *  12. Toast Notifications
 * ============================================================================
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. Mobile Menu
   * ------------------------------------------------------------------------- */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 2. Header scroll effect
   * ------------------------------------------------------------------------- */
  const header = document.querySelector('.lay-header');
  if (header) {
    const onScroll = () => {
      header.setAttribute('data-scroll', window.scrollY > 20 ? 'scrolled' : 'top');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
   * 3. Product Gallery
   * ------------------------------------------------------------------------- */
  const mainImage = document.querySelector('[data-product-main-image]');
  const thumbs = document.querySelectorAll('[data-product-thumb]');

  if (mainImage && thumbs.length) {
    thumbs.forEach((thumb) => {
      thumb.addEventListener('click', () => {
        const src = thumb.getAttribute('data-src');
        if (src) {
          mainImage.src = src;
          thumbs.forEach((t) => t.classList.remove('is-active'));
          thumb.classList.add('is-active');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 4. Size & Color Selector
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('[data-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.lay-product__sizes')
        .querySelectorAll('[data-size]')
        .forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  document.querySelectorAll('[data-color]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.lay-product__colors')
        .querySelectorAll('[data-color]')
        .forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  /* --------------------------------------------------------------------------
   * 5. Quantity Selector
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('[data-qty]').forEach((container) => {
    const input = container.querySelector('input[type="number"]');
    const dec = container.querySelector('[data-qty-dec]');
    const inc = container.querySelector('[data-qty-inc]');
    if (!input || !dec || !inc) return;

    dec.addEventListener('click', () => {
      input.value = Math.max(1, parseInt(input.value || '1', 10) - 1);
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
    inc.addEventListener('click', () => {
      const max = parseInt(input.getAttribute('max') || '999', 10);
      input.value = Math.min(max, parseInt(input.value || '1', 10) + 1);
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  /* --------------------------------------------------------------------------
   * 6. Intersection Observer — Fade-in
   * ------------------------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
   * 7. Salla Cart count updater
   * ------------------------------------------------------------------------- */
  if (window.salla) {
    window.salla.onReady(() => {
      window.salla.cart.event.onUpdated((summary) => {
        const countEl = document.querySelector('[data-cart-count]');
        if (countEl && summary && typeof summary.count !== 'undefined') {
          countEl.textContent = summary.count;
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 8. Mobile Filter Toggle
   * ------------------------------------------------------------------------- */
  const filterToggle = document.querySelector('[data-filter-toggle]');
  const filterSidebar = document.querySelector('.lay-filters');
  if (filterToggle && filterSidebar) {
    filterToggle.addEventListener('click', () => {
      filterSidebar.classList.toggle('is-open');
    });
  }

  /* --------------------------------------------------------------------------
   * 9. Tabs
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('[data-tab-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-tabs]');
      if (!group) return;
      group.querySelectorAll('[data-tab-btn]').forEach((b) => b.classList.remove('is-active'));
      group.querySelectorAll('[data-tab-panel]').forEach((p) => p.classList.remove('is-active'));
      btn.classList.add('is-active');
      const panel = group.querySelector('[data-tab-panel="' + btn.getAttribute('data-tab-btn') + '"]');
      if (panel) panel.classList.add('is-active');
    });
  });

  /* --------------------------------------------------------------------------
   * 10. FAQ Accordion
   * ------------------------------------------------------------------------- */
  document.querySelectorAll('.lay-faq-item__question').forEach((q) => {
    q.addEventListener('click', () => {
      q.parentElement.classList.toggle('is-open');
    });
  });

  /* --------------------------------------------------------------------------
   * 11. Offers Slider Dots
   * ------------------------------------------------------------------------- */
  const offersSlider = document.querySelector('[data-offers-slider]');
  const offerDots = document.querySelectorAll('[data-offer-dot]');
  if (offersSlider && offerDots.length) {
    const cards = offersSlider.children;
    offerDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        if (cards[i]) {
          cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
          offerDots.forEach((d) => d.classList.remove('is-active'));
          dot.classList.add('is-active');
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
   * 12. Toast Notifications
   * ------------------------------------------------------------------------- */
  window.layToast = function (message, type) {
    type = type || 'info';
    var toast = document.createElement('div');
    toast.className = 'lay-toast lay-toast--' + type;
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () {
      toast.classList.add('is-visible');
    });
    setTimeout(function () {
      toast.classList.remove('is-visible');
      setTimeout(function () { toast.remove(); }, 400);
    }, 3000);
  };

})();
