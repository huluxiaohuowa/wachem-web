/* WA family behaviour · v2
   Canonical copy: wa-apps/wa-family/ · vendored byte-identical into each site.
   Load it in <head> without defer: it marks the document as scripted before the
   first paint, then wires the scroll reveal (fires once) and the header drawer.
   Progressive enhancement: with scripting off nothing is hidden and the nav stays
   in the header. */
(() => {
  document.documentElement.classList.add('wa-js');

  const init = () => {
    const targets = document.querySelectorAll('.wa-reveal, [data-wa-stagger]');
    if (targets.length) {
      const show = (el) => el.setAttribute('data-visible', '');
      if (!('IntersectionObserver' in window)) {
        targets.forEach(show);
      } else {
        const observer = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            show(entry.target);
            observer.unobserve(entry.target);
          }
        }, { rootMargin: '-100px 0px' });
        targets.forEach((el) => observer.observe(el));
      }
    }

    const drawer = document.querySelector('[data-wa-drawer]');
    const toggle = document.querySelector('[data-wa-menu-toggle]');
    if (!drawer || !toggle) return;

    const panel = drawer.querySelector('.wa-drawer__panel');
    const closeButton = drawer.querySelector('[data-wa-drawer-close]');
    const isOpen = () => drawer.hasAttribute('data-open');
    const setOpen = (open) => {
      if (open) drawer.setAttribute('data-open', '');
      else drawer.removeAttribute('data-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) {
        const first = panel && panel.querySelector('a, button');
        if (first) first.focus();
      } else {
        toggle.focus();
      }
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));
    drawer.addEventListener('click', (event) => {
      const target = event.target;
      if (target === drawer || target.classList.contains('wa-drawer__backdrop')) setOpen(false);
    });
    if (closeButton) closeButton.addEventListener('click', () => setOpen(false));
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) setOpen(false);
    });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
