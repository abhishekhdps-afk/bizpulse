// ── MAIN.JS — BizPulse v2 ──
// All interactive JS: search, nav, forms, scroll reveal, active nav

document.addEventListener('DOMContentLoaded', () => {

  // ── MOBILE NAV ──
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileClose');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => mobileNav.classList.add('open'));
    mobileClose?.addEventListener('click', () => mobileNav.classList.remove('open'));
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileNav.classList.remove('open')));
  }

  // ── MOBILE SEARCH ──
  const mobileSearchBtn = document.getElementById('mobileSearchBtn');
  const mobileSearchInput = document.getElementById('mobileSearchInput');
  if (mobileSearchBtn && mobileSearchInput) {
    mobileSearchBtn.addEventListener('click', () => {
      const q = mobileSearchInput.value.trim();
      if (q) triggerSearch(q);
    });
    mobileSearchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') { const q = mobileSearchInput.value.trim(); if (q) triggerSearch(q); }
    });
  }

  // ── DESKTOP SEARCH OVERLAY ──
  const openBtn = document.getElementById('openSearch');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('closeSearch');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');
  const searchHint = document.getElementById('searchHint');

  function openSearch() {
    if (!overlay) return;
    overlay.classList.add('open');
    setTimeout(() => searchInput?.focus(), 100);
  }
  function closeSearch() {
    if (!overlay) return;
    overlay.classList.remove('open');
    if (searchInput) searchInput.value = '';
    if (searchResults) searchResults.innerHTML = '';
    if (searchHint) searchHint.style.display = 'block';
  }
  function triggerSearch(query) {
    if (!searchResults) return;
    openSearch();
    if (searchInput) searchInput.value = query;
    const html = buildSearchResults(query);
    searchResults.innerHTML = html;
    if (searchHint) searchHint.style.display = html ? 'none' : 'block';
  }

  openBtn?.addEventListener('click', openSearch);
  closeBtn?.addEventListener('click', closeSearch);
  overlay?.addEventListener('click', e => { if (e.target === overlay) closeSearch(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSearch(); });

  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim();
    if (!searchResults) return;
    if (q.length < 2) {
      searchResults.innerHTML = '';
      if (searchHint) searchHint.style.display = 'block';
      return;
    }
    const html = buildSearchResults(q);
    searchResults.innerHTML = html;
    if (searchHint) searchHint.style.display = 'none';
  });

  document.getElementById('searchSubmit')?.addEventListener('click', () => {
    const q = searchInput?.value.trim();
    if (q) {
      const html = buildSearchResults(q);
      if (searchResults) searchResults.innerHTML = html;
    }
  });

  // ── FORMS — generic handler ──
  function handleForm(formId, successId) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const msg = document.getElementById(successId);
      if (msg) { msg.classList.add('show'); }
      form.reset();
      setTimeout(() => msg?.classList.remove('show'), 5000);
    });
  }
  handleForm('nl-form', 'nl-success');
  handleForm('nl-form-2', 'nl-success-2');
  handleForm('adv-form', 'adv-success');
  handleForm('contact-form', 'contact-success');
  handleForm('partner-form', 'partner-success');
  handleForm('lead-form', 'lead-success');
  handleForm('submit-article-form', 'submit-success');

  // ── ACTIVE NAV LINK ──
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-nav a').forEach(link => {
    const href = (link.getAttribute('href') || '').split('/').pop();
    if (href && href === currentFile) link.classList.add('active');
  });

  // ── SCROLL REVEAL ──
  const revealEls = document.querySelectorAll('.card, .author-card, .trend-card, .adv-stat, .side-item, .cta-box, .cred-stat, .reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.08 });
    revealEls.forEach(el => { el.classList.add('reveal'); io.observe(el); });
  }

  // ── CATEGORY FILTER (category page) ──
  window.filterCat = function(e, cat) {
    e.preventDefault();
    document.querySelectorAll('.cats-inner a').forEach(a => a.classList.remove('active'));
    e.currentTarget.classList.add('active');
    document.querySelectorAll('#cat-grid .card-wrap').forEach(card => {
      const c = card.dataset.cat;
      card.style.display = (cat === 'all' || c === cat) ? 'block' : 'none';
    });
  };

  // ── TAG FILTER (category page) ──
  document.querySelectorAll('.tag[data-filter]').forEach(tag => {
    tag.addEventListener('click', () => {
      const filter = tag.dataset.filter;
      document.querySelectorAll('.tag[data-filter]').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      document.querySelectorAll('#cat-grid .card-wrap').forEach(card => {
        card.style.display = (filter === 'all' || card.dataset.cat === filter) ? 'block' : 'none';
      });
    });
  });

});
