// Shared components injected via JS

const HEADER_HTML = `
<div class="topbar">BIZPULSE GLOBAL <span>●</span> Your Edge in Business Intelligence <span>●</span> Trusted by 500K+ Professionals Worldwide</div>
<header>
  <div class="header-inner">
    <a href="../index.html" class="logo">BizPulse<span>.</span><small>Global Business Intelligence</small></a>
    <nav>
      <a href="../pages/category.html">Categories</a>
      <a href="../pages/authors.html">Authors</a>
      <a href="../pages/advertise.html">Advertise</a>
      <a href="../pages/contact.html">Contact</a>
      <a href="../pages/subscribe.html" class="nav-cta">Subscribe</a>
    </nav>
    <button class="search-btn" aria-label="Search">🔍</button>
    <div class="hamburger" role="button" aria-label="Menu">
      <span></span><span></span><span></span>
    </div>
  </div>
</header>
<nav class="mobile-nav" aria-label="Mobile navigation">
  <button class="mobile-close" aria-label="Close">✕</button>
  <a href="../index.html">Home</a>
  <a href="../pages/category.html">Categories</a>
  <a href="../pages/authors.html">Authors</a>
  <a href="../pages/advertise.html">Advertise</a>
  <a href="../pages/contact.html">Contact</a>
  <a href="../pages/subscribe.html">Subscribe</a>
</nav>
<div class="search-overlay" role="dialog" aria-label="Search">
  <button class="search-close" aria-label="Close search">✕</button>
  <div class="search-box">
    <input type="text" placeholder="Search articles, topics, authors…" aria-label="Search input">
    <button>Search</button>
  </div>
</div>`;

const HEADER_HTML_ROOT = HEADER_HTML
  .replace(/href="\.\.\/index\.html"/g, 'href="index.html"')
  .replace(/href="\.\.\/pages\//g, 'href="pages/');

const FOOTER_HTML = `
<footer>
  <div class="footer-inner">
    <div class="footer-top">
      <div class="footer-brand">
        <div class="logo">BizPulse<span>.</span><small>Global Business Intelligence</small></div>
        <p style="margin-top:12px">Delivering sharp analysis, bold ideas, and real-world intelligence to entrepreneurs, investors, and leaders worldwide.</p>
        <div class="socials" style="margin-top:20px">
          <a href="#" class="social-link" aria-label="Twitter">𝕏</a>
          <a href="#" class="social-link" aria-label="LinkedIn">in</a>
          <a href="#" class="social-link" aria-label="YouTube">▶</a>
          <a href="#" class="social-link" aria-label="Instagram">◎</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Sections</h4>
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
          <li><a href="#">Partnerships</a></li>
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
          <li><a href="#">Contact</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 BizPulse. All rights reserved.</span>
      <span>Built for global business intelligence.</span>
    </div>
  </div>
</footer>`;

// Inject into page
document.addEventListener('DOMContentLoaded', () => {
  const hWrap = document.getElementById('header-wrap');
  const fWrap = document.getElementById('footer-wrap');
  const isRoot = !window.location.pathname.includes('/pages/');
  if (hWrap) hWrap.innerHTML = isRoot ? HEADER_HTML_ROOT : HEADER_HTML;
  if (fWrap) fWrap.innerHTML = FOOTER_HTML;
});
