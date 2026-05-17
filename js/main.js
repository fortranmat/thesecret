/* ═══════════════════════════════════════════════
   THE SECRET — Main JS
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  // ── NAV SCROLL STATE ────────────────────────
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 60);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── HAMBURGER ───────────────────────────────
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ── SCROLL REVEAL ───────────────────────────
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, (entry.target.dataset.delay || 0) * 1);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => {
      if (!el.dataset.delay) el.dataset.delay = i * 80;
      io.observe(el);
    });
  }

  // ── ACTIVE NAV LINK ──────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href === currentPage) a.classList.add('active');
  });

  // ── CONTACT FORM ────────────────────────────
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = document.getElementById('form-msg');
      const btn = form.querySelector('.btn');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      // Simulate — replace with Formspree / Netlify Forms action
      setTimeout(() => {
        if (msg) {
          msg.textContent = '✦ Your message has been received. We will reach you through the silence between thoughts.';
          msg.classList.add('success');
        }
        form.reset();
        btn.textContent = 'Send Message';
        btn.disabled = false;
      }, 1200);
    });
  }

  // ── SUBTLE PARTICLE CURSOR TRAIL (optional) ──
  let lastX = 0, lastY = 0;
  document.addEventListener('mousemove', (e) => {
    if (Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY) < 30) return;
    lastX = e.clientX; lastY = e.clientY;

    const dot = document.createElement('div');
    dot.style.cssText = `
      position:fixed;left:${e.clientX}px;top:${e.clientY}px;
      width:3px;height:3px;border-radius:50%;
      background:rgba(201,168,76,0.5);pointer-events:none;
      z-index:9999;transition:all 0.8s ease;transform:translate(-50%,-50%);
    `;
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.opacity = '0';
      dot.style.transform = 'translate(-50%,-50%) scale(0)';
    });
    setTimeout(() => dot.remove(), 800);
  });

});
