/* ============================================================
   nav.js — Sticky navbar + mobile menu + active section highlight
   好糧 低脂x纖食x手作
   ============================================================ */

export function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const navLinks = menu ? menu.querySelectorAll('.nav__link') : [];

  if (!nav || !toggle || !menu) return;

  // ── Sticky scroll shadow ──
  const onScroll = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile menu toggle ──
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('nav__menu--open', !expanded);
    document.body.style.overflow = !expanded ? 'hidden' : '';
  });

  // ── Close menu on link click (mobile) ──
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('nav__menu--open');
      document.body.style.overflow = '';
    });
  });

  // ── Close menu on outside click ──
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && menu.classList.contains('nav__menu--open')) {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('nav__menu--open');
      document.body.style.overflow = '';
    }
  });

  // ── Active section highlight via IntersectionObserver ──
  const sections = document.querySelectorAll('section[id]');
  if (sections.length === 0) return;

  const observerOptions = {
    rootMargin: `-${nav.offsetHeight + 16}px 0px -60% 0px`,
    threshold: 0,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        link.classList.toggle('active', href === `#${id}`);
      });
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}
