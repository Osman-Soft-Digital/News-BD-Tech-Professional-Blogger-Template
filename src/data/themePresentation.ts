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
  suggestedDescription:
    'News BD Tech — Professional Blogger Template (Light & Dark Mode, Bangla + English Typography, Hero Slider, Category Grids) by Osman-Soft-Digital.',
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
    category: 'Apps & Software',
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
    category: 'FinTech',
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
  'Cyber Security',
  'Free AI Tools',
  'Google Gemini',
  'FinTech',
  'Digital Payments',
  'Cryptocurrency',
  'AI Video Editor',
  'Deep Web',
  'Tech News',
];

export const QUICK_TILES = [
  { label: 'AI Tools', color: '#22c55e', short: 'AI' },
  { label: 'Cyber Security', color: '#2563eb', short: 'SEC' },
  { label: 'Software', color: '#4f46e5', short: 'APP' },
  { label: 'Tech News', color: '#f97316', short: 'NEWS' },
  { label: 'FinTech', color: '#0ea5e9', short: 'FIN' },
  { label: 'Tutorials', color: '#10b981', short: 'HOW' },
  { label: 'Reviews', color: '#8b5cf6', short: 'REV' },
];

export const RESPONSIVE_BREAKPOINTS: BreakpointSpec[] = [
  {
    range: '> 1100px',
    device: 'Desktop & Wide Monitors',
    behavior: '2-column .page grid (fluid main + 330px sidebar), full breaking ticker, visible tagline, and 3-column category card grids.',
  },
  {
    range: '<= 1100px',
    device: 'Small Laptops & Landscape Tablets',
    behavior: 'Single-column .page grid for clean focus; topbar ticker and tagline hide automatically to prevent header crowding.',
  },
  {
    range: '<= 860px',
    device: 'Portrait Tablets',
    behavior: 'Recent feed switches from 2 columns to 1 column; category cards move to 2 columns; Subscribe CTA compacts to icon-only.',
  },
  {
    range: '<= 720px',
    device: 'Mobile Smartphones',
    behavior: 'Single-column cards, horizontal scrollable 7-tile strip (112px each), full-width search bar, and overlaid hero slide visuals.',
  },
  {
    range: '<= 420px',
    device: 'Compact Smartphones',
    behavior: 'Logo scales to 23px, dark/light toggle tightens to 32px segments, and topbar date adopts 13px compact scale.',
  },
];

export const WIDGET_SETUP: WidgetSpec[] = [
  {
    id: 'Header / #logo',
    role: 'Brand Logo & Wordmark',
    instructions: 'Upload a custom logo image (max height 52px) or keep the default News BD Tech wordmark.',
  },
  {
    id: '#HTML3 (#tagline)',
    role: 'Header Tagline',
    instructions: 'Add a concise Bengali or English editorial descriptor shown beside the header brand.',
  },
  {
    id: '#PageList1 (#page-nav)',
    role: 'Sticky Primary Navigation',
    instructions: 'Configure top-level category and static page links inside the sticky navy bar.',
  },
  {
    id: '#LinkList1 (#social)',
    role: 'Social Media Links',
    instructions: 'Add links for YouTube, Facebook, Telegram, X, Instagram, WhatsApp, TikTok, or LinkedIn.',
  },
  {
    id: '#cfg & #tilecfg',
    role: 'Hero & Quick Tiles Config',
    instructions: 'Map category labels for the hero slider and the 7-column quick category strip.',
  },
  {
    id: '#PopularPosts1 & #Label1',
    role: 'Sidebar Discovery Widgets',
    instructions: 'Display ranked popular articles and clickable category filter labels in the 330px sidebar.',
  },
  {
    id: '#HTML4 (#newsletter)',
    role: 'Newsletter Subscription Card',
    instructions: 'Connect your email subscription endpoint inside the gradient sidebar newsletter card.',
  },
  {
    id: '#HTML5 (#cta) & #HTML6 (#copyname)',
    role: 'Bottom CTA & Copyright',
    instructions: 'Configure the pre-footer CTA banner and site copyright while preserving developer credit.',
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
    <strong>Modern, High-Speed Responsive Technology &amp; Digital News Blogger Theme</strong><br />
    Crafted for Bangla &amp; English tech journalism, AI coverage, software reviews, and digital media portals.<br />
    Officially engineered and maintained by <a href="https://github.com/Osman-Soft-Digital"><strong>Osman-Soft-Digital</strong></a>.
  </p>

  <p>
    <a href="https://news-bd-tech.blogspot.com/" target="_blank" rel="noopener noreferrer">
      <img src="https://img.shields.io/badge/Live%20Demo-Visit%20Site-2563eb?style=for-the-badge&logo=blogger&logoColor=white" alt="Live Demo" />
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
    <a href="#copyright--theme-protection-policy">Theme Policy</a>
  </p>
</div>

---

## Table of Contents

1. [Project Introduction](#project-introduction)
2. [Live Demo](#live-demo)
3. [Project Screenshots Gallery](#project-screenshots-gallery)
4. [Theme Features](#theme-features)
5. [Responsive Design Information](#responsive-design-information)
6. [Supported Devices](#supported-devices)
7. [Technology Stack](#technology-stack)
8. [Installation Guide](#installation-guide)
9. [Setup Instructions](#setup-instructions)
10. [Customization Information](#customization-information)
11. [Developer Information](#developer-information)
12. [Copyright & Theme Protection Policy](#copyright--theme-protection-policy)
13. [License and Permission Notice](#license-and-permission-notice)
14. [Contact and Support](#contact-and-support)

---

## Project Introduction

**News BD Tech** (\`OSD-Tech-Theme\`) is a purpose-built, editorial-grade Blogger theme developed by **Osman-Soft-Digital** for technology news portals, AI & cybersecurity publications, gadget review blogs, and bilingual (**Bangla + English**) digital media websites.

Built around a crisp **Deep Navy (\`#0a1a4d\`)**, **Electric Cobalt (\`#2563eb\`)**, and **Cyan (\`#06b6d4\`)** design system with native Light and Dark mode persistence, the theme combines fast static rendering with a clean multi-zone magazine layout—featuring a live breaking news ticker, hero post carousel, 7-column category tiles strip, structured recent & category post grids, and a distraction-free article reading experience.

---

## Live Demo

Experience the unmodified production theme in real time:

> **Live Demo URL:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)

[![Open Live Demo](https://img.shields.io/badge/Open%20Live%20Website-news--bd--tech.blogspot.com-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white)](https://news-bd-tech.blogspot.com/)

---

## Project Screenshots Gallery

> **Note for Maintainers:** Place authentic browser captures from [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/) inside \`assets/screenshots/\` using the filenames below so every preview reflects the real, unmodified theme.

| View | Preview Path | Focus Area |
| :--- | :--- | :--- |
| **Homepage Preview (Desktop)** | \`assets/screenshots/homepage-desktop.png\` | Topbar ticker, sticky nav, hero carousel, 7 quick tiles, recent feed & sidebar |
| **Mobile View** | \`assets/screenshots/mobile-view.png\` | Compact header, horizontal scrollable tiles, single-column responsive feed |
| **Dark Mode Preview** | \`assets/screenshots/dark-mode.png\` | \`[data-theme='dark']\` deep slate (\`#0a0f1e\`) surface & high-contrast cards |
| **Post Details Page** | \`assets/screenshots/post-details.png\` | Gradient post header, reading progress bar, breadcrumbs, share tools & dual comments |
| **Category & Sidebar Widgets** | \`assets/screenshots/sidebar-footer.png\` | Popular Posts, Labels Cloud, Newsletter subscription box, CTA & dark footer |

---

## Theme Features

Every feature listed below is verified directly from the live **News BD Tech** theme architecture:

### Editorial & Navigation Experience
- **Top Utility Bar & Breaking News Ticker (\`#tk\`):** Displays current date (\`#bn-date\`), auto-scrolling news ticker with pause-on-hover and \`prefers-reduced-motion\` accessibility support, social links, and quick search trigger.
- **Sticky Navigation Bar (\`#page-nav\`):** Glass-accented deep navy sticky navigation bar featuring dynamic Blogger \`PageList1\` links and a prominent **Subscribe** CTA button (\`#newsletter\`).
- **7-Column Quick Category Tiles (\`#tiles\`):** Color-coded category icon strip with hover tint feedback on desktop and smooth horizontal swipe scrolling on mobile viewports.
- **Hero Carousel Slider (\`#hero\`):** Multi-slide featured article showcase with gradient-masked thumbnails, category badges, previous/next navigation arrows, and active dot indicators.

### Content Grids & Sidebar Modules
- **Dual-Zone Recent Feed (\`rbig\` + \`rlist\`):** Highlighted lead story paired with structured horizontal list items and category color-coded badges.
- **3-Column Category Cards (\`cards\`):** Clean \`16:10\` thumbnail cards with fallback placeholder styling (\`.thumb.ph\`) when posts have no cover image.
- **Sidebar Widgets:** Popular Posts (\`PopularPosts1\`), Labels Cloud (\`Label1\`), Newsletter Card (\`#newsletter\`), and Follow Us Social Bar (\`LinkList1\`).

### Post Details & Reader Experience
- **Reading Progress Indicator (\`#rp\`):** Smooth top scroll progress bar tracking article completion.
- **Gradient Post Header (\`post-head\`):** Displays category kicker badge, clean breadcrumb navigation (\`crumbs\`), article headline, and estimated reading time.
- **Social Share & Copy Link Bar:** Instant sharing buttons plus one-click URL copy button (\`.cp\`).
- **Previous / Next Post Navigation (\`post-nav\`) & Related Posts:** Seamless article discovery at the end of every post.
- **Dual Tabbed Comment System:** Tabbed switcher supporting both native Blogger comments and Facebook comments.
- **Back-to-Top Button (\`#to-top\`):** Appears automatically on scroll for quick return to top.

### Visual System & Identity Integrity
- **Persistent Light & Dark Mode (\`#toggle\`):** User preference saved via \`localStorage\` using \`[data-theme='dark']\` CSS custom properties.
- **Built-in Developer Credit Guard:** Actively verifies and preserves the developer attribution in \`.f-copy\`.

---

## Responsive Design Information

| Breakpoint | Layout Behavior |
| :--- | :--- |
| **\`> 1100px\` (Desktop)** | Full 2-column \`.page\` grid (\`minmax(0, 1fr) 330px\` sidebar), visible tagline, breaking news ticker, and 3-column category card grid. |
| **\`<= 1100px\` (Small Laptop / Landscape Tablet)** | Collapses main content + sidebar into a single column (\`minmax(0, 1fr)\`), hides topbar ticker & tagline for clean spacing. |
| **\`<= 860px\` (Portrait Tablet)** | Switches \`.recent\` from 2 columns to 1 column, switches \`.cards\` to 2 columns, wraps header cleanly, and compacts Subscribe button text. |
| **\`<= 720px\` (Mobile)** | Single-column \`.cards\`, horizontal swipeable \`.tiles\` strip (\`112px\` per tile), full-width search bar, overlaid hero image, and compact post typography. |
| **\`<= 420px\` (Compact Mobile)** | Scales logo wordmark to \`23px\`, tightens toggle controls (\`32px\`), and refines topbar date typography (\`13px\`). |

---

## Supported Devices

- **Desktop Monitors** (\`1280px\` – \`1920px+\`, max container width \`1320px\`)
- **Laptops & Ultrabooks** (\`1024px\` – \`1440px\`)
- **Tablets** (iPad, Android Tablets in portrait & landscape)
- **Smartphones** (iOS Safari, Android Chrome, and mobile webviews down to \`320px\`)

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| **CMS Platform** | Google Blogger (Blogspot XML Template Engine) |
| **Markup** | Semantic HTML5 + Blogger \`<b:section>\` / \`<b:widget>\` Tags |
| **Styling** | CSS3 Custom Properties (\`:root\` / \`[data-theme='dark']\`), CSS Grid, Flexbox |
| **Interactivity** | Vanilla JavaScript (ES6+, zero heavy external JS frameworks) |
| **Typography** | Google Fonts — \`Hind Siliguri\` (400, 500, 600, 700) & \`Plus Jakarta Sans\` (600, 700, 800) |
| **Icons** | Font Awesome \`6.5.1\` Free |

---

## Installation Guide

1. **Obtain the Official Theme Package** from [\`Osman-Soft-Digital/OSD-Tech-Theme\`](https://github.com/Osman-Soft-Digital/OSD-Tech-Theme).
2. **Back Up Your Existing Blogger Theme** via **Blogger Dashboard -> Theme -> Customize -> Backup -> Download**.
3. **Upload the XML Theme** via **Blogger Dashboard -> Theme -> Customize -> Restore -> Upload** (or **Edit HTML**).
4. **Verify Mobile Theme Settings** are set to **Desktop** so the responsive layout handles all mobile viewports automatically.

---

## Setup Instructions

Configure the built-in Blogger Layout widgets from **Blogger Dashboard -> Layout**:

- **\`Header\` / \`#logo\`:** Upload custom logo (\`max-height: 52px\`) or keep text title.
- **\`#HTML3\` (\`#tagline\`):** Set header tagline.
- **\`#PageList1\` (\`#page-nav\`):** Configure sticky navigation links.
- **\`#LinkList1\` (\`#social\`):** Add social URLs (YouTube, Facebook, Telegram, X, Instagram, WhatsApp, TikTok, LinkedIn).
- **\`#cfg\` & \`#tilecfg\`:** Configure hero slider & 7 quick-access category tiles.
- **\`#PopularPosts1\` & \`#Label1\`:** Configure sidebar popular posts and labels.
- **\`#HTML4\` (\`#newsletter\`):** Connect email subscription form.
- **\`#HTML5\` (\`#cta\`) & \`#HTML6\` (\`#copyname\`):** Configure bottom CTA and site copyright.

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
  --sans: 'Hind Siliguri', 'Plus Jakarta Sans', sans-serif;
}

[data-theme='dark'] {
  --bg: #0a0f1e;
  --card: #121a30;
  --text: #e8edf8;
  --muted: #93a1bd;
  --line: #223055;
}
\`\`\`

---

## Developer Information

- **Project Name:** News BD Tech
- **Repository:** \`OSD-Tech-Theme\`
- **Original Developer / Owner:** **Osman-Soft-Digital**
- **Official GitHub Organization:** [https://github.com/Osman-Soft-Digital](https://github.com/Osman-Soft-Digital)
- **Official Live Demo:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)

---

## Copyright & Theme Protection Policy

**News BD Tech** is the exclusive intellectual property of **Osman-Soft-Digital**:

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

This repository and its theme files are **not** released under an open-source license. All source code, design tokens, layout architecture, and documentation are protected under proprietary copyright held by **Osman-Soft-Digital**.

---

## Contact and Support

- **GitHub Organization:** [https://github.com/Osman-Soft-Digital](https://github.com/Osman-Soft-Digital)
- **Repository:** [https://github.com/Osman-Soft-Digital/OSD-Tech-Theme](https://github.com/Osman-Soft-Digital/OSD-Tech-Theme)
- **Live Demo & Reference:** [https://news-bd-tech.blogspot.com/](https://news-bd-tech.blogspot.com/)
- **Policy Reference:** [\`THEME_PROTECTION_POLICY.md\`](THEME_PROTECTION_POLICY.md)
`;

export const POLICY_MARKDOWN = `# Theme Protection & Developer Identity Policy

**Project:** News BD Tech (\`OSD-Tech-Theme\`)  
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
