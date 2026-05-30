# BizPulse — Business Magazine Website

A fully responsive, SEO-friendly business magazine website built with pure HTML, CSS, and JavaScript. No frameworks, no build tools. Just copy and push to GitHub Pages.

---

## 📁 File Structure

```
bizpulse/
├── index.html                  ← Homepage
├── css/
│   └── style.css               ← All styles (single file)
├── js/
│   ├── components.js           ← Shared header & footer (injected via JS)
│   └── main.js                 ← Nav, search, forms, scroll reveal
└── pages/
    ├── article-ai.html         ← Article: AI & Tech
    ├── article-startup.html    ← Article: Startups
    ├── article-finance.html    ← Article: Finance
    ├── article-leadership.html ← Article: Leadership
    ├── article-innovation.html ← Article: Innovation
    ├── category.html           ← Browse categories (filterable)
    ├── authors.html            ← Author profiles
    ├── advertise.html          ← Advertise With Us + enquiry form
    ├── contact.html            ← Contact & Partnership page
    └── subscribe.html          ← Newsletter + subscription plans
```

---

## 🚀 Deploy to GitHub Pages (Free Hosting)

1. Create a new GitHub repository (e.g. `bizpulse`)
2. Copy all files into the repo maintaining the folder structure above
3. Go to **Settings → Pages → Source → Deploy from branch → main / (root)**
4. Your site will be live at `https://yourusername.github.io/bizpulse/`

---

## ✅ Features Included

| Feature | Status |
|---|---|
| Homepage with featured articles | ✅ |
| Live market ticker | ✅ |
| Category filter bar | ✅ |
| 5 full article pages | ✅ |
| Authors page | ✅ |
| Advertise With Us page | ✅ |
| Lead gen / Subscribe page (3 plans) | ✅ |
| Contact & Partnership form | ✅ |
| Newsletter signup | ✅ |
| Search overlay (UI) | ✅ |
| Responsive mobile design | ✅ |
| Mobile hamburger menu | ✅ |
| Scroll reveal animations | ✅ |
| SEO meta tags on all pages | ✅ |
| No dependencies / no build step | ✅ |

---

## 🎨 Design System

- **Fonts:** Playfair Display (serif) + DM Sans (body) + DM Mono (labels)
- **Primary Color:** `#c8392b` (BizPulse Red)
- **Secondary:** `#1a3a5c` (Deep Navy)
- **Background:** `#fafaf7` (Warm White) / `#0a0a0a` (Near Black)

All design tokens are CSS variables in `css/style.css` — easy to customise.

---

## ⚙️ To Connect a Backend Later

- **Forms:** Replace `form.addEventListener('submit',...)` in `js/main.js` with a `fetch()` POST to your API or a service like Formspree / EmailJS
- **Search:** Replace the `alert()` in `js/main.js` with a real search API call
- **Articles:** Replace static HTML with a CMS (Ghost, Sanity, Contentful) or a static site generator (Astro, Eleventy)

---

Built for **Abhishekh** · BizPulse Global Business Intelligence
