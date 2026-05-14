/* ============================================================
   main.js — Entry point: init all components
   好糧 低脂x纖食x手作
   ============================================================ */

import { initNav } from './components/nav.js';
import { initForms } from './components/form.js';

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initForms();
  initFaqAccordion();
  initLazyFade();
});

/* ── FAQ Accordion ── */
function initFaqAccordion() {
  const questions = document.querySelectorAll('.faq__question');

  questions.forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answerId = btn.getAttribute('aria-controls');
      const answer = document.getElementById(answerId);

      if (!answer) return;

      // Close all others
      questions.forEach(other => {
        if (other === btn) return;
        other.setAttribute('aria-expanded', 'false');
        const otherAnswerId = other.getAttribute('aria-controls');
        const otherAnswer = document.getElementById(otherAnswerId);
        if (otherAnswer) otherAnswer.hidden = true;
      });

      // Toggle current
      btn.setAttribute('aria-expanded', String(!expanded));
      answer.hidden = expanded;
    });
  });
}

/* ── Lazy Fade-in with IntersectionObserver ── */
function initLazyFade() {
  const targets = document.querySelectorAll(
    '.menu-card, .feature-card, .testimonial-card, .stat, .faq__item'
  );

  if (!('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('visible'));
    return;
  }

  targets.forEach(el => el.classList.add('lazy-fade'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => observer.observe(el));
}
