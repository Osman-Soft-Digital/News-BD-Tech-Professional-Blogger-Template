export interface VerifiedArticle {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  url: string;
  accent: string;
}

export interface BreakpointSpec {
  range: string;
  device: string;
  behavior: string;
}

export interface WidgetSpec {
  id: string;
  role: string;
  instructions: string;
}

export const REPO_INFO = {
  projectName: 'News BD Tech — Professional Blogger Template',
  repoName: 'OSD-Tech-Theme',
  organization: 'Osman-Soft-Digital',
  orgUrl: 'https://github.com/Osman-Soft-Digital',
  repoUrl: 'https://github.com/Osman-Soft-Digital/OSD-Tech-Theme',
  liveDemoUrl: 'https://news-bd-tech.blogspot.com/',
  templateFileName: 'news-bd-tech-template.xml',
  suggestedDescription:
    'News BD Tech — Professional Blogger Template (Light & Dark Mode, Bangla + English Typography, 4-Slide Hero, 7 Quick Tiles, Dual Comments) by Osman-Soft-Digital.',
};

export const VERIFIED_ARTICLES: VerifiedArticle[] = [
  {
    id: 'cyber-security-2026',
    category: 'Cyber Security',
    title: 'Cyber Security Guide 2026: অনলাইনে হ্যাকার, প্রতারণা ও তথ্য চুরি থেকে সুরক্ষিত থাকার পূর্ণাঙ্গ কৌশল',
    excerpt: 'ডিজিটাল নিরাপত্তা, টু-ফ্যাক্টর অথেনটিকেশন, ফিশিং প্রতিরোধ এবং নিরাপদ ব্রাউজিংয়ের আধুনিক গাইডলাইন।',
    date: 'October 2026',
    readTime: '6 min read',
    url: 'https://news-bd-tech.blogspot.com/2026/10/cyber-security-guide-2026.html',
    accent: '#2563eb',
  },
  {
    id: 'messaging-apps',
    category: 'Software',
    title: 'WhatsApp, IMO ও Telegram: কোন অ্যাপের কী সুবিধা ও অসুবিধা এবং কোনটি আপনার জন্য সেরা?',
    excerpt: 'জনপ্রিয় তিনটি মেসেজিং প্ল্যাটফর্মের প্রাইভেসি, ফাইল শেয়ারিং, কল কোয়ালিটি এবং সিকিউরিটি তুলনা।',
    date: 'September 2026',
    readTime: '5 min read',
    url: 'https://news-bd-tech.blogspot.com/2026/09/whatsapp-imo-telegram.html',
    accent: '#7c3aed',
  },
  {
    id: 'google-ai-plus',
    category: 'AI Tools',
    title: 'শিক্ষার্থীদের জন্য ১ বছর ফ্রি Google AI Plus, যেভাবে আবেদন করবেন',
    excerpt: 'স্টুডেন্ট ভেরিফিকেশন প্রক্রিয়া, প্রয়োজনীয় ডকুমেন্ট এবং Google AI Plus-এর প্রিমিয়াম সুবিধাসমূহ।',
    date: 'August 2026',
    readTime: '4 min read',
    url: 'https://news-bd-tech.blogspot.com/2026/08/google-ai-plus-student-offer.html',
    accent: '#ea580c',
  },
  {
    id: 'zar-wallet',
    category: 'Internet',
    title: 'ZAR Wallet কী? $1 Bonus, Referral, Card, Send ও Withdraw সম্পর্কে সম্পূর্ণ গাইড',
    excerpt: 'ডিজিটাল পেমেন্ট ও ওয়ালেট অ্যাকাউন্ট তৈরি, কার্ড ব্যবস্থাপনা এবং লেনদেনের নিয়মাবলি।',
    date: 'September 2026',
    readTime: '5 min read',
    url: 'https://news-bd-tech.blogspot.com/2026/09/zar-wallet-1-bonus-referral-card-send.html',
    accent: '#059669',
  },
];

export const VERIFIED_LABELS = [
  'AI Tools',
  'Android',
  'Cyber Security',
  'Free AI Tools',
  'Gaming',
  'Google Gemini',
  'Internet',
  'PC & Hardware',
  'Software',
];

export const QUICK_TILES = [
  { label: 'Android', color: '#22c55e', short: 'AND' },
  { label: 'AI Tools', color: '#2563eb', short: 'AI' },
  { label: 'Software', color: '#4f46e5', short: 'APP' },
  { label: 'Cyber Security', color: '#f97316', short: 'SEC' },
  { label: 'PC & Hardware', color: '#0ea5e9', short: 'PC' },
  { label: 'Internet', color: '#10b981', short: 'WEB' },
  { label: 'Gaming', color: '#8b5cf6', short: 'GAME' },
];

export const RESPONSIVE_BREAKPOINTS: BreakpointSpec[] = [
  {
    range: '> 1100px',
    device: 'Desktop & Wide Monitors',
    behavior: '2-column .page grid (fluid main + 330px sidebar), visible tagline, breaking ticker, and 3-column More Posts grid.',
  },
  {
    range: '<= 1100px',
    device: 'Small Laptops & Landscape Tablets',
    behavior: 'Single-column .page grid; topbar ticker (.tb-tick) and tagline hide automatically to keep header clean.',
  },
  {
    range: '<= 860px',
    device: 'Portrait Tablets',
    behavior: 'Recent feed switches from 2 columns to 1 column; category cards move to 2 columns; Subscribe CTA hides text span.',
  },
  {
    range: '<= 720px',
    device: 'Mobile Smartphones',
    behavior: 'Single-column cards, horizontal scrollable 7-tile strip (112px per tile), full-width search bar, and overlaid hero slide visuals.',
  },
  {
    range: '<= 420px',
    device: 'Compact Smartphones',
    behavior: 'Logo wordmark scales to 23px, dark/light toggle tightens to 32px segments, and topbar date adopts 13px compact scale.',
  },
];

export const WIDGET_SETUP: WidgetSpec[] = [
  {
    id: 'Image1 (#logo)',
    role: 'Header Logo',
    instructions: 'Upload a logo image (max height 52px) or leave blank to display blog title + meta description.',
  },
  {
    id: 'HTML3 (#tagline)',
    role: 'Header Tagline',
    instructions: 'Edit the header descriptor (default: Explore Tech. Get Smarter. Stay Ahead.).',
  },
  {
    id: 'PageList1 (#page-nav)',
    role: 'Sticky Primary Navigation',
    instructions: 'Manage navbar links; published Blogger Pages also append automatically and mirror to footer links (#f-links).',
  },
  {
    id: 'PopularPosts1 & Label1',
    role: 'Sidebar Discovery Widgets',
    instructions: 'Displays numbered Popular Posts (3 items) and clickable Categories pill tags in the 330px sidebar.',
  },
  {
    id: 'HTML4 (#newsletter)',
    role: 'FeedBurner Newsletter',
    instructions: 'Replace YOUR_FEEDBURNER_ID with your FeedBurner URI inside the gradient sidebar subscription box.',
  },
  {
    id: 'HTML5 (#cta)',
    role: 'Bottom CTA Banner',
    instructions: 'Customize the pre-footer CTA headline, 3 check items, and /p/about.html button link.',
  },
  {
    id: 'LinkList1 (#social)',
    role: 'Social Links (#cfg)',
    instructions: 'Add URLs for YouTube, Facebook, Telegram, X, Instagram, WhatsApp, TikTok, LinkedIn, or GitHub.',
  },
  {
    id: 'LinkList2 (#tilecfg)',
    role: 'Category Tiles (#cfg)',
    instructions: 'Configure the 7 category tiles (Android, AI Tools, Software, Cyber Security, PC & Hardware, Internet, Gaming).',
  },
  {
    id: 'HTML6 (#copyname)',
    role: 'Copyright Text',
    instructions: 'Customize site copyright text while keeping the Developed by Osman Soft Digital credit intact.',
  },
];

export const PROTECTION_RULES = [
  'মূল Developer Name (Osman-Soft-Digital) কোনো অবস্থাতেই পরিবর্তন করা যাবে না।',
  'Developer Credit মুছে ফেলা, লুকানো, পরিবর্তন করা বা অন্য কারও নামে প্রকাশ করা যাবে না।',
  'Original Branding এবং Copyright Notice প্রতিটি ইনস্টলেশনে সংরক্ষণ করতে হবে।',
  'অনুমতি ছাড়া থিমটি নিজের তৈরি বলে দাবি করা যাবে না।',
  'অনুমতি ছাড়া থিমের পুনর্বিক্রয়, পুনর্বিতরণ বা অন্যের কাছে লাইসেন্স প্রদান করা যাবে না।',
  'থিমটি কোনো প্রতারণামূলক, ক্ষতিকর বা বেআইনি কাজে ব্যবহার করা যাবে না।',
  'থিমের মালিকানা বা Developer Identity পরিবর্তন করে কোনো সংস্করণ প্রকাশ করা যাবে না।',
];

export const README_MARKDOWN = `<div align="center">
  <a href="https://news-bd-tech.blogspot.com/" target="_blank" rel="noopener noreferrer">
    <img src="assets/banner.svg" alt="News BD Tech — Professional Blogger Template Banner" width="100%" />
  </a>

  <br /><br />

  <img src="assets/logo.svg" alt="News BD Tech Logo" width="76" height="76" />

  <h1>News BD Tech — Professional Blogger Template</h1>

  <p>
    <strong>Modern, High-Speed Responsive Technology &amp; Digital News Blogger Template</strong><br />
    Crafted for Bangla &amp; English tech journalism, AI coverage, software reviews, and digital media portals.<br />
    Officially engineered and maintained by <a href="https://github.com/Osman-Soft-Digital"><strong>Osman-Soft-Digital</strong></a>.
  </p>

  <p>
    <a href="https://news-bd-tech.blogspot.com/" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Site-2563eb?style=for-the-badge&logo=blogger&logoColor=white" alt="Live Demo" />
    </a>
    <a href="news-bd-tech-template.xml" download>
      <img src="https://img.shields.io/badge/Download-Theme%20XML-0a1a4d?style=for-the-badge&logo=codeforces&logoColor=white" alt="Download Theme XML" />
    </a>
    <a href="https://github.com/Osman-Soft-Digital">
      <img src="https://img.shields.io/badge/Organization-Osman--Soft--Digital-0a1a4d?style=for-the-badge&logo=github&logoColor=white" alt="Organization" />
    </a>
    <a href="#copyright--theme-protection-policy">
      <img src="https://img.shields.io/badge/License-Proprietary%20%7C%20All%20Rights%20Reserved-dc2626?style=for-the-badge" alt="License" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Platform-Blogger%20XML-f97316?style=flat-square&logo=blogger&logoColor=white" alt="Platform Blogger" />
    <img src="https://img.shields.io/badge/Design-Responsive%20Mobile--First-06b6d4?style=flat-square" alt="Responsive" />
    <img src="https://img.shields.io/badge/Theme%20Mode-Light%20%26%20Dark-0f172a?style=flat-square" alt="Light and Dark Mode" />
    <img src="https://img.shields.io/badge/Typography-Hind%20Siliguri%20%2B%20Plus%20Jakarta%20Sans-123a9c?style=flat-square" alt="Typography" />
    <img src="https://img.shields.io/badge/Icons-Font%20Awesome%206.5.1-2563eb?style=flat-square&logo=fontawesome&logoColor=white" alt="Font Awesome" />
  </p>

  <p>
    <a href="https://news-bd-tech.blogspot.com/"><strong>Explore Live Demo &rarr;</strong></a>
    &nbsp;&middot;&nbsp;
    <a href="#project-screenshots-gallery">Screenshots</a>
    &nbsp;&middot;&nbsp;
    <a href="#installation-guide">Installation</a>
    &nbsp;&middot;&nbsp;
    <a href="#setup-instructions">Setup Guide</a>
    &nbsp;&middot;&nbsp;
    <a href="#copyright--theme-protection-policy">Theme Policy</a>
  </p>
</div>

---

## Table of Contents

1. [Project Introduction](#project-introduction)
2. [Live Demo](#live-demo)
3. [Repository Structure](#repository-structure)
4. [Project Screenshots Gallery](#project-screenshots-gallery)
5. [Theme Features](#theme-features)
6. [Responsive Design Information](#responsive-design-information)
7. [Supported Devices](#supported-devices)
8. [Technology Stack](#technology-stack)
9. [Installation Guide](#installation-guide)
10. [Setup Instructions](#setup-instructions)
11. [Customization Information](#customization-information)
12. [Developer Information](#developer-information)
13. [Copyright & Theme Protection Policy](#copyright--theme-protection-policy)
14. [License and Permission Notice](#license-and-permission-notice)
15. [Contact and Support](#contact-and-support)

---

## Project Introduction

**News BD Tech — Professional Blogger Template** (\`OSD-Tech-Theme\`) is a purpose-built, editorial-grade Blogger XML template developed by **Osman-Soft-Digital** for technology news portals, AI & cybersecurity publications, software & hardware review blogs, and bilingual (**Bangla + English**) digital media websites.

Built around a crisp **Deep Navy (\`#0a1a4d\`)**, **Electric Cobalt (\`#2563eb\`)**, and **Cyan (\`#06b6d4\`)** design system with persistent Light & Dark mode switching, the template combines lightweight Blogger XML markup (\`news-bd-tech-template.xml\`) with zero-framework Vanilla JavaScript—delivering a live breaking news ticker, 4-slide hero carousel, 7-tile category strip, multi-layout post feeds, and a reader-focused article view.

---

## Live Demo

Experience the unmodified production template in real time:

> **Live Demo URL:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)

[![Open Live Demo](https://img.shields.io/badge/Open%20Live%20Website-news--bd--tech.blogspot.com-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white)](https://news-bd-tech.blogspot.com/)

---

## Repository Structure

\`\`\`text
OSD-Tech-Theme/
├── news-bd-tech-template.xml      # Original, unmodified Blogger XML template file
├── README.md                      # Professional project landing page documentation
├── THEME_PROTECTION_POLICY.md     # Developer identity & copyright protection notice
└── assets/
    ├── banner.svg                 # Custom horizontal GitHub project banner
    ├── logo.svg                   # Vector brand emblem
    ├── logo.jpg                   # Brand emblem image
    └── screenshots/               # Authentic browser screenshots from the live template
\`\`\`

---

## Project Screenshots Gallery

> **Maintainer Note:** Capture authentic browser screenshots from [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/) and store them in \`assets/screenshots/\` using the exact filenames below.

| View | Preview Path | Focus Area |
| :--- | :--- | :--- |
| **Homepage Preview (Desktop)** | \`assets/screenshots/homepage-desktop.png\` | Topbar ticker, sticky nav, 4-slide hero carousel, 7 quick tiles, recent feed & sidebar |
| **Mobile View** | \`assets/screenshots/mobile-view.png\` | Compact header, horizontal scrollable tiles, single-column responsive feed |
| **Dark Mode Preview** | \`assets/screenshots/dark-mode.png\` | \`[data-theme='dark']\` deep slate (\`#0a0f1e\`) canvas & high-contrast cards |
| **Post Details Page** | \`assets/screenshots/post-details.png\` | Gradient post header, reading progress bar, breadcrumbs, share buttons & dual comments |
| **Sidebar, CTA & Footer** | \`assets/screenshots/sidebar-footer.png\` | Numbered Popular Posts, Categories pills, FeedBurner newsletter, bottom CTA & dark footer |

---

## Theme Features

Every feature below is documented directly from \`news-bd-tech-template.xml\` and verified on the live demo:

### Header, Utility Bar & Navigation
- **Top Utility Bar (\`#bn-date\` & \`#tk\`):** Displays current localized date and an auto-scrolling Breaking News Ticker populated from the latest 8 posts (\`/feeds/posts/summary\`), with pause-on-hover and \`prefers-reduced-motion\` support.
- **Flexible Brand Header (\`#logo\` & \`#tagline\`):** Supports custom logo image upload (\`Image1\`) or falls back automatically to site title + meta description, paired with an editable Header Tagline (\`HTML3\`).
- **Persistent Light & Dark Theme Toggle (\`#toggle\`):** Saves reader preference in \`localStorage\` (\`th\`) and applies \`[data-theme='dark']\` cleanly before first paint.
- **Sticky Navigation Bar (\`#page-nav\` & \`.sub-btn\`):** Sticky deep navy navigation bar combining \`PageList1\` with automatic page discovery from \`/feeds/pages/default\`, plus a direct **Subscribe** button scrolling to \`#newsletter\`.

### Homepage Layout & Smart Media Handling
- **4-Slide Hero Carousel (\`#hero\`):** Showcases the top 4 posts with gradient-masked imagery, touch swipe gestures, 6-second auto-advance, arrow controls (\`#hp\`, \`#hn\`), and active dot indicators (\`#dots\`).
- **7-Tile Quick Category Bar (\`#tiles\`):** Configured via \`LinkList2\` (\`Android\`, \`AI Tools\`, \`Software\`, \`Cyber Security\`, \`PC & Hardware\`, \`Internet\`, \`Gaming\`) with automatic Font Awesome icon matching and auto-linked \`/search/label/\` routes.
- **Recent Posts Split Grid (\`.rbig\` + \`.rlist\`):** Highlights the 5th post as a lead feature card paired with a 3-item horizontal list (\`posts 6–8\`), followed by a 3-column **More Posts** card grid (\`posts 9+\`).
- **Automatic High-Res Thumbnail Upgrade:** Upgrades Blogger \`/s72-c/\` and YouTube thumbnails to \`/s1000/\` and \`hqdefault.jpg\`, with a clean gradient fallback (\`.thumb.ph\`) when posts have no image.

### Sidebar, Bottom CTA & Footer
- **Numbered Popular Posts (\`PopularPosts1\`):** Displays ranked trending posts with circular step counters (\`1, 2, 3\`) and thumbnails.
- **Category Filter Pills (\`Label1\`):** Clean rounded label links with hover highlight states.
- **Gradient Newsletter Box (\`HTML4\` / \`#newsletter\`):** Built-in FeedBurner email subscription form.
- **Stay Connected Social Bar (\`LinkList1\`):** Auto-renders branded social buttons for YouTube, Facebook, Telegram, X, Instagram, WhatsApp, TikTok, LinkedIn, and GitHub.
- **Bottom Call-to-Action Banner (\`HTML5\` / \`#cta\`):** Pre-footer value proposition strip with checklist items and About link.
- **Auto-Synced Footer (\`.site-footer\`):** Mirrors header logo & nav links (\`#f-links\`), shows customizable copyright (\`HTML6\`), and includes a back-to-top button (\`#to-top\`).

### Post Details & Reader Experience
- **Scroll Reading Progress Bar (\`#rp\`) & Reading Time (\`#rt\`):** Fixed 3px gradient progress indicator at the top of the viewport and automatic word-count reading time badge (\`180 wpm\`).
- **Breadcrumbs (\`crumbs\`) & Gradient Post Header (\`post-head\`):** Displays Home / Primary Label / Title path, author chip, date chip, and comment count.
- **Social Share & Copy Link Bar (\`.share\`):** Direct sharing to Facebook, WhatsApp, X, plus one-click **Copy link** (\`#cp\`).
- **Dual Tabbed Comments (\`#comments\`):** Tabbed switcher supporting **Name or Google** (native Blogger comment iframe) and **Facebook** (\`fb-comments\`).
- **Newer / Older Post Navigation & Related Posts (\`#related\`):** Automatically fetches up to 3 related cards from the current post's primary label.

### Developer Identity Protection
- **Built-in Credit Integrity Guard:** Verifies and preserves \`Developed by Osman Soft Digital\` inside \`.f-copy\`.

---

## Responsive Design Information

| Breakpoint | Layout Behavior |
| :--- | :--- |
| **\`> 1100px\` (Desktop)** | Full 2-column \`.page\` grid (\`minmax(0, 1fr) 330px\` sidebar), visible tagline, breaking news ticker, and 3-column More Posts grid. |
| **\`<= 1100px\` (Laptop / Landscape Tablet)** | Collapses main content + sidebar into a single column (\`minmax(0, 1fr)\`), hides topbar ticker and tagline for balanced spacing. |
| **\`<= 860px\` (Portrait Tablet)** | Switches \`.recent\` from 2 columns to 1 column, switches \`.cards\` to 2 columns, wraps header controls, and hides Subscribe label text. |
| **\`<= 720px\` (Mobile)** | Single-column \`.cards\`, horizontal swipeable \`.tiles\` strip (\`112px\` per tile), full-width search bar, overlaid hero image, and compact post typography. |
| **\`<= 420px\` (Compact Mobile)** | Scales logo wordmark to \`23px\`, tightens dark/light toggle segments (\`32px\`), and refines topbar date typography (\`13px\`). |

---

## Supported Devices

- **Desktop Monitors** (\`1280px\` – \`1920px+\`, max container width \`1320px\`)
- **Laptops & Ultrabooks** (\`1024px\` – \`1440px\`)
- **Tablets** (iPad & Android Tablets in portrait and landscape)
- **Smartphones** (iOS Safari, Android Chrome, and mobile webviews down to \`320px\`)

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **CMS Platform** | Google Blogger (Blogspot XML Template Engine, \`b:css='false'\`, \`b:responsive='true'\`) |
| **Markup** | Semantic HTML5 + Blogger \`<b:section>\`, \`<b:widget>\`, \`<b:includable>\` |
| **Styling** | CSS3 Custom Properties (\`:root\` / \`[data-theme='dark']\`), CSS Grid, Flexbox |
| **Interactivity** | Vanilla JavaScript (ES6+, zero heavy JS frameworks) |
| **Typography** | Google Fonts — \`Hind Siliguri\` (400, 500, 600, 700) & \`Plus Jakarta Sans\` (600, 700, 800) |
| **Icons** | Font Awesome \`6.5.1\` Free |

---

## Installation Guide

1. **Download the Official Template** from [\`Osman-Soft-Digital/OSD-Tech-Theme\`](https://github.com/Osman-Soft-Digital/OSD-Tech-Theme) or download [\`news-bd-tech-template.xml\`](news-bd-tech-template.xml) directly.
2. **Back Up Your Current Blogger Theme** via **Blogger Dashboard -> Theme -> Customize -> Backup -> Download**.
3. **Install \`news-bd-tech-template.xml\`** via **Blogger Dashboard -> Theme -> Customize -> Restore -> Upload** (or **Edit HTML**).
4. **Keep Mobile Theme Set to Desktop** in **Theme -> Mobile Settings** so the built-in responsive layout handles mobile viewports.

---

## Setup Instructions

Configure every built-in widget from **Blogger Dashboard -> Layout**:

- **\`Image1\` (\`#logo\`):** Upload custom logo (\`max-height: 52px\`) or leave empty to render blog title + meta description.
- **\`HTML3\` (\`#tagline\`):** Edit the header tagline (default: \`Explore Tech. Get Smarter. Stay Ahead.\`).
- **\`PageList1\` (\`#page-nav\`):** Manage primary nav links; published Blogger Pages also append automatically and sync to footer links (\`#f-links\`).
- **\`PopularPosts1\` & \`Label1\`:** Configure numbered Popular Posts (3 items) and Categories pill tags.
- **\`HTML4\` (\`#newsletter\`):** Replace \`YOUR_FEEDBURNER_ID\` with your FeedBurner URI.
- **\`HTML5\` (\`#cta\`):** Customize the bottom CTA headline, checklist items, and \`/p/about.html\` button.
- **\`LinkList1\` (\`#social\`):** Add links for YouTube, Facebook, Telegram, X, Instagram, WhatsApp, TikTok, LinkedIn, or GitHub.
- **\`LinkList2\` (\`#tilecfg\`):** Configure the 7 quick-access category tiles (\`Android\`, \`AI Tools\`, \`Software\`, \`Cyber Security\`, \`PC & Hardware\`, \`Internet\`, \`Gaming\`).
- **\`HTML6\` (\`#copyname\`):** Customize copyright text while keeping the developer credit intact.

---

## Customization Information

\`\`\`css
:root {
  --navy: #0a1a4d;
  --navy2: #123a9c;
  --blue: #2563eb;
  --cyan: #06b6d4;
  --teal: #14b8a6;
  --bg: #eef3fb;
  --card: #ffffff;
  --text: #0f172a;
  --muted: #64748b;
  --line: #e3e9f4;
  --shadow: 0 6px 22px rgba(15,42,122,.08);
  --sans: 'Hind Siliguri', 'Plus Jakarta Sans', sans-serif;
}

[data-theme='dark'] {
  --bg: #0a0f1e;
  --card: #121a30;
  --text: #e8edf8;
  --muted: #93a1bd;
  --line: #223055;
  --shadow: 0 6px 22px rgba(0,0,0,.45);
}
\`\`\`

---

## Developer Information

- **Project Name:** News BD Tech — Professional Blogger Template
- **Repository:** \`OSD-Tech-Theme\`
- **Original Developer / Owner:** **Osman-Soft-Digital**
- **Official GitHub Organization:** [https://github.com/Osman-Soft-Digital](https://github.com/Osman-Soft-Digital)
- **Official Live Demo:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)

---

## Copyright & Theme Protection Policy

**News BD Tech — Professional Blogger Template** is the exclusive intellectual property of **Osman-Soft-Digital**:

1. **Original Developer Name Cannot Be Changed:** The developer name (**Osman-Soft-Digital**) must remain untouched.
2. **Developer Credit Protection:** The developer credit in the footer must **never** be deleted, hidden, altered, or published under another person's or organization's name.
3. **Original Branding & Copyright Preservation:** Original branding and copyright notices must be preserved intact.
4. **No Unpermitted Authorship Claims:** You may **not** claim this theme as your own creation without explicit permission.
5. **No Unauthorized Resale or Redistribution:** Reselling, redistributing, or sublicensing this theme without authorization is strictly prohibited.
6. **No Fraudulent, Harmful, or Illegal Use:** Using this theme for deceptive, harmful, or unlawful websites is strictly forbidden.
7. **Ownership & Developer Identity Lock:** Publishing modified versions with altered ownership or developer identity is prohibited.

> Any individual or organization seeking usage rights outside these terms **must obtain prior written permission from Osman-Soft-Digital**.

---

## License and Permission Notice

**Copyright &copy; Osman-Soft-Digital. All Rights Reserved.**

This repository and its template files are **not** released under an open-source license. All source code, design tokens, layout architecture, and documentation are protected under proprietary copyright held by **Osman-Soft-Digital**.

---

## Contact and Support

- **GitHub Organization:** [https://github.com/Osman-Soft-Digital](https://github.com/Osman-Soft-Digital)
- **Repository:** [https://github.com/Osman-Soft-Digital/OSD-Tech-Theme](https://github.com/Osman-Soft-Digital/OSD-Tech-Theme)
- **Live Demo & Reference:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)
- **Policy Reference:** [\`THEME_PROTECTION_POLICY.md\`](THEME_PROTECTION_POLICY.md)

<div align="center">
  <br />
  <sub>&copy; News BD Tech — Professional Blogger Template &middot; All Rights Reserved</sub><br />
  <sub>Developed by <a href="https://github.com/Osman-Soft-Digital"><strong>Osman-Soft-Digital</strong></a></sub>
</div>
`;

export const POLICY_MARKDOWN = `# Theme Protection & Developer Identity Policy

**Project:** News BD Tech — Professional Blogger Template (\`OSD-Tech-Theme\`)  
**Official Developer / Owner:** [Osman-Soft-Digital](https://github.com/Osman-Soft-Digital)  
**Live Demo:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)  
**Repository:** [https://github.com/Osman-Soft-Digital/OSD-Tech-Theme](https://github.com/Osman-Soft-Digital/OSD-Tech-Theme)

---

## Mandatory Ownership & Attribution Rules

All rights, authorship, source code structure, visual identity, and intellectual property of **News BD Tech** belong exclusively to **Osman-Soft-Digital**.

1. **Developer Name Integrity:** The original developer name (**Osman-Soft-Digital**) must **never** be changed or replaced.
2. **Developer Credit Protection:** The footer developer credit and attribution code must **never** be removed, hidden, modified, obfuscated, or published under another individual's or organization's name.
3. **Original Branding & Copyright Preservation:** Original branding, copyright notices, and repository attribution notices must remain intact across all installations.
4. **No False Authorship Claims:** You may **not** claim this theme or any derivative of it as your own creation without explicit written permission from **Osman-Soft-Digital**.
5. **No Unauthorized Resale or Redistribution:** Reselling, redistributing, mirroring as an original template, or sublicensing this theme to third parties without prior written authorization is strictly prohibited.
6. **Prohibition of Harmful or Illegal Use:** This theme must **not** be used for fraudulent, deceptive, phishing, malicious, or unlawful activities.
7. **Ownership Identity Lock:** Republishing or distributing modified versions with altered ownership metadata or developer identity is strictly forbidden.

---

© Osman-Soft-Digital. All rights reserved.
`;
