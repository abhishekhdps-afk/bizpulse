// ── SHARED COMPONENTS ──
// Injected into every page via JS so you only maintain one header/footer

const ARTICLES_DB = [
  { title: "How Generative AI Is Redefining Competitive Advantage", cat: "AI & Tech", url: "article-ai.html", desc: "Companies embedding AI into core workflows are seeing 3x productivity gains." },
  { title: "India's Next Unicorn Wave: ₹500 Cr Bets on Deep Tech", cat: "Startups", url: "article-startup.html", desc: "A new class of deep-tech founders is drawing serious capital from global investors." },
  { title: "Global Markets 2025: Navigating Rate Uncertainty", cat: "Finance", url: "article-finance.html", desc: "Central banks worldwide are signalling caution. What this means for your portfolio." },
  { title: "The CEO Playbook: Building Resilient Teams", cat: "Leadership", url: "article-leadership.html", desc: "Fortune 500 executives reveal the management strategies that actually work." },
  { title: "Sustainable Business: How Green Innovation Drives Profit", cat: "Innovation", url: "article-innovation.html", desc: "ESG early movers are generating real, measurable returns. Here's the data." },
  { title: "Why 73% of Fortune 500 CEOs Are Restructuring", cat: "Business", url: "category.html", desc: "The post-pandemic reset is accelerating across industries worldwide." },
  { title: "5 AI Tools Every Entrepreneur Needs in 2025", cat: "AI & Tech", url: "article-ai.html", desc: "From automating operations to generating deep customer insights." },
  { title: "Bootstrapped to $10M: The New Playbook for Solo Founders", cat: "Startups", url: "article-startup.html", desc: "Profitability-first strategies are making a major comeback in 2025." },
  { title: "SIP vs Lumpsum: What 20 Years of Data Tells Us", cat: "Finance", url: "article-finance.html", desc: "We analysed two decades of market cycles to give a definitive answer." },
  { title: "The Feedback Loop: Why Best Leaders Seek Criticism", cat: "Leadership", url: "article-leadership.html", desc: "Leaders who build feedback-rich cultures consistently outperform." },
];

function buildSearchResults(query) {
  if (!query || query.length < 2) return '';
  const q = query.toLowerCase();
  const hits = ARTICLES_DB.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.cat.toLowerCase().includes(q) ||
    a.desc.toLowerCase().includes(q)
  );
  if (!hits.length) return '<p style="color:#555;font-family:var(--mono);font-size:13px;margin-top:8px;">No results found. Try another keyword.</p>';
  const isRoot = !window.location.pathname.includes('/pages/');
  const prefix = isRoot ? 'pages/' : '';
  return hits.map(a => `
    <div class="search-result-item" onclick="window.location='${prefix}${a.url}'">
      <div class="res-cat">${a.cat}</div>
      <h4>${a.title}</h4>
      <p>${a.desc}</p>
    </div>`).join('');
}

const NAV_LINKS_ROOT = `
  <a href="pages/category.html">Categories</a>
  <a href="pages/authors.html">Authors</a>
  <a href="pages/advertise.html">Advertise</a>
  <a href="pages/contact.html">Contact</a>
  <a href="pages/subscribe.html" class="nav-cta">Subscribe</a>`;

const NAV_LINKS_PAGE = `
  <a href="category.html">Categories</a>
  <a href="authors.html">Authors</a>
  <a href="advertise.html">Advertise</a>
  <a href="contact.html">Contact</a>
  <a href="subscribe.html" class="nav-cta">Subscribe</a>`;

const MOB_LINKS_ROOT = `
  <a href="index.html">Home</a>
  <a href="pages/category.html">Categories</a>
  <a href="pages/authors.html">Authors</a>
  <a href="pages/advertise.html">Advertise</a>
  <a href="pages/contact.html">Contact</a>
  <a href="pages/subscribe.html">Subscribe</a>`;

const MOB_LINKS_PAGE = `
  <a href="../index.html">Home</a>
  <a href="category.html">Categories</a>
  <a href="authors.html">Authors</a>
  <a href="advertise.html">Advertise</a>
  <a href="contact.html">Contact</a>
  <a href="subscribe.html">Subscribe</a>`;

function buildHeader(isRoot) {
  const logo = isRoot ? 'index.html' : '../index.html';
  return `
<div class="topbar">
  📊 BizPulse Global <span>●</span> Business Intelligence for Entrepreneurs, Investors & Leaders
  <span>●</span> <a href="${isRoot ? 'pages/' : ''}subscribe.html">Subscribe Free →</a>
</div>
<header>
  <div class="header-inner">
    <a href="${logo}" class="logo">BizPulse<span>.</span><small>Global Business Intelligence</small></a>
    <nav>
      ${isRoot ? NAV_LINKS_ROOT : NAV_LINKS_PAGE}
    </nav>
    <button class="search-btn" id="openSearch" aria-label="Search">🔍 Search</button>
    <div class="hamburger" id="hamburger" role="button" aria-label="Open menu">
      <span></span><span></span><span></span>
    </div>
  </div>
</header>
<nav class="mobile-nav" id="mobileNav" aria-label="Mobile navigation">
  <button class="mobile-close" id="mobileClose" aria-label="Close menu">✕</button>
  ${isRoot ? MOB_LINKS_ROOT : MOB_LINKS_PAGE}
  <div class="mobile-search">
    <input type="text" id="mobileSearchInput" placeholder="Search articles…">
    <button id="mobileSearchBtn">🔍</button>
  </div>
</nav>
<div class="search-overlay" id="searchOverlay" role="dialog" aria-label="Search">
  <button class="search-close" id="closeSearch" aria-label="Close search">✕</button>
  <div class="search-box">
    <input type="text" id="searchInput" placeholder="Search articles, topics, categories…" autocomplete="off">
    <button id="searchSubmit">Search</button>
  </div>
  <div class="search-results" id="searchResults"></div>
  <p class="search-hint" id="searchHint">Try: "AI", "Startups", "Finance", "Leadership"…</p>
</div>`;
}

const FOOTER_HTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="logo">BizPulse<span>.</span><small>Global Business Intelligence</small></div>
        <p style="margin-top:14px">Sharp analysis and real-world intelligence for entrepreneurs, investors, and leaders across 80+ countries.</p>
        <div class="socials" style="margin-top:20px">
          <a href="#" class="social-link" aria-label="Twitter">𝕏</a>
          <a href="#" class="social-link" aria-label="LinkedIn">in</a>
          <a href="#" class="social-link" aria-label="YouTube">▶</a>
          <a href="#" class="social-link" aria-label="Instagram">◎</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Categories</h4>
        <ul>
          <li><a href="#">Business</a></li>
          <li><a href="#">AI & Tech</a></li>
          <li><a href="#">Startups</a></li>
          <li><a href="#">Finance</a></li>
          <li><a href="#">Leadership</a></li>
          <li><a href="#">Innovation</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Our Authors</a></li>
          <li><a href="#">Advertise</a></li>
          <li><a href="#">Submit an Article</a></li>
          <li><a href="#">Careers</a></li>
          <li><a href="#">Press Kit</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Legal</h4>
        <ul>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Use</a></li>
          <li><a href="#">Cookie Policy</a></li>
          <li><a href="#">Disclaimer</a></li>
          <li><a href="#">Contact Us</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 BizPulse Media Pvt. Ltd. All rights reserved.</span>
      <span>Targeting entrepreneurs, investors & leaders worldwide.</span>
    </div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const isRoot = !window.location.pathname.includes('/pages/');
  const hWrap = document.getElementById('header-wrap');
  const fWrap = document.getElementById('footer-wrap');
  if (hWrap) hWrap.innerHTML = buildHeader(isRoot);
  if (fWrap) fWrap.innerHTML = FOOTER_HTML;
});
