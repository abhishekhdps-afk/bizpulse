// ── MOBILE NAV ──
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
const mobileClose = document.querySelector('.mobile-close');
if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
  mobileClose?.addEventListener('click', () => mobileNav.classList.remove('open'));
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
}

// ── SEARCH OVERLAY ──
const searchBtn = document.querySelector('.search-btn');
const searchOverlay = document.querySelector('.search-overlay');
const searchClose = document.querySelector('.search-close');
if (searchBtn && searchOverlay) {
  searchBtn.addEventListener('click', () => { searchOverlay.classList.add('open'); searchOverlay.querySelector('input').focus(); });
  searchClose?.addEventListener('click', () => searchOverlay.classList.remove('open'));
  searchOverlay.addEventListener('click', e => { if (e.target === searchOverlay) searchOverlay.classList.remove('open'); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') searchOverlay.classList.remove('open'); });
  searchOverlay.querySelector('button')?.addEventListener('click', () => {
    const q = searchOverlay.querySelector('input').value.trim();
    if (q) alert(`Searching for: "${q}"\n(Connect a backend to enable real search.)`);
  });
}

// ── FORMS ──
function handleForm(formId, msgId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const msg = document.getElementById(msgId);
    if (msg) { msg.classList.add('show'); }
    form.reset();
    setTimeout(() => msg && msg.classList.remove('show'), 4000);
  });
}
handleForm('nl-form', 'nl-success');
handleForm('adv-form', 'adv-success');
handleForm('contact-form', 'contact-success');
handleForm('partner-form', 'partner-success');

// ── ACTIVE NAV ──
(function() {
  const links = document.querySelectorAll('nav a, .cats-inner a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(l => {
    const href = l.getAttribute('href') || '';
    if (href && (href === current || href.includes(current))) l.classList.add('active');
  });
})();

// ── SCROLL REVEAL ──
const revealEls = document.querySelectorAll('.card, .author-card, .trend-card, .adv-stat, .side-item');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }
    });
  }, { threshold: 0.08 });
  revealEls.forEach(el => {
    el.style.opacity = '0'; el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    io.observe(el);
  });
}
