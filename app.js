/* ══════════════════════════════════════════════════════════════
   Bio-Logic Aqua® Combined Storefront — JS
   ══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  // ─── Header Scroll Effect ───
  const header = document.getElementById('header');
  let lastScroll = 0;
  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // ─── Theme Toggle ───
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  // Default to dark — no localStorage
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    themeToggle.setAttribute('aria-label',
      next === 'dark' ? 'Toggle light mode' : 'Toggle dark mode'
    );
  });

  // ─── Mobile Menu ───
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobileOverlay');
  const mobileLinks = overlay.querySelectorAll('a');

  const toggleMobile = (open) => {
    const isOpen = open !== undefined ? open : !overlay.classList.contains('open');
    overlay.classList.toggle('open', isOpen);
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggleMobile());
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleMobile(false));
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      toggleMobile(false);
    }
  });

  // ─── Smooth Scroll for Anchor Links ───
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = header.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ─── Scroll Reveal Fallback (for browsers without animation-timeline) ───
  if (!CSS.supports('animation-timeline', 'view()')) {
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length > 0) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach(el => {
        el.style.opacity = '0';
        io.observe(el);
      });
    }
  }

  // ─── Active Nav Link Highlighting ───
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + header.offsetHeight + 100;
    let current = '';
    sections.forEach(section => {
      if (section.offsetTop <= scrollPos) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').substring(1);
      if (href === current) {
        link.style.color = 'var(--text)';
      } else {
        link.style.color = '';
      }
    });
  };
  window.addEventListener('scroll', updateActiveLink, { passive: true });

})();
