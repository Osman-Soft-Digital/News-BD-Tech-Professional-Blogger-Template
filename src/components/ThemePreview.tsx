import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Check,
  ExternalLink,
  Mail,
  Monitor,
  Moon,
  Search,
  Share2,
  Smartphone,
  Sun,
  FileText,
} from 'lucide-react';
import {
  QUICK_TILES,
  REPO_INFO,
  VERIFIED_ARTICLES,
  VERIFIED_LABELS,
} from '../data/themePresentation';

type PreviewMode = 'desktop' | 'mobile' | 'post';

export function ThemePreview() {
  const [view, setView] = useState<PreviewMode>('desktop');
  const [themeDark, setThemeDark] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [commentTab, setCommentTab] = useState<'blogger' | 'facebook'>('blogger');
  const [copiedLink, setCopiedLink] = useState(false);
  const [progress, setProgress] = useState(38);

  const activeSlide = VERIFIED_ARTICLES[slideIndex];

  const handleCopyPostLink = () => {
    navigator.clipboard?.writeText(activeSlide.url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 1800);
  };

  const bgSurface = themeDark ? 'bg-[#0a0f1e] text-[#e8edf8]' : 'bg-[#eef3fb] text-[#0f172a]';
  const cardSurface = themeDark
    ? 'bg-[#121a30] border-[#223055] text-[#e8edf8]'
    : 'bg-white border-[#e3e9f4] text-[#0f172a]';
  const mutedText = themeDark ? 'text-[#93a1bd]' : 'text-[#64748b]';
  const lineBorder = themeDark ? 'border-[#223055]' : 'border-[#e3e9f4]';

  return (
    <section id="theme-preview" className="py-16 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-medium text-blue-700 mb-2">01. Verified Architecture Preview</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Interactive Layout Preview from Live Demo
            </h2>
            <p className="text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Every section, color token, and widget below mirrors the production structure at{' '}
              <a
                href={REPO_INFO.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-medium underline underline-offset-4 hover:text-blue-900"
              >
                news-bd-tech.blogspot.com
              </a>
              . Switch between Desktop, Mobile, Dark Mode, and Post Details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => setView('desktop')}
                className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'desktop'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                Desktop Home
              </button>
              <button
                type="button"
                onClick={() => setView('mobile')}
                className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'mobile'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Mobile View
              </button>
              <button
                type="button"
                onClick={() => setView('post')}
                className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === 'post'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                Post Details
              </button>
            </div>

            <button
              type="button"
              onClick={() => setThemeDark((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Toggle simulated theme light or dark mode"
            >
              {themeDark ? <Sun className="w-3.5 h-3.5 text-amber-500" /> : <Moon className="w-3.5 h-3.5 text-blue-700" />}
              {themeDark ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>

        {/* Preview Stage */}
        <div className="rounded-2xl border border-slate-200 bg-slate-100/70 p-4 sm:p-6">
          <div
            className={`mx-auto transition-all duration-200 rounded-xl overflow-hidden border ${lineBorder} ${bgSurface} shadow-sm ${
              view === 'mobile' ? 'max-w-[390px]' : 'w-full'
            }`}
          >
            {/* Browser Bar */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
              <div className="flex items-center gap-2 truncate">
                <span className="font-mono text-slate-400">https://</span>
                <span className="font-mono text-white truncate">news-bd-tech.blogspot.com</span>
              </div>
              <a
                href={REPO_INFO.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white font-medium whitespace-nowrap shrink-0"
              >
                Live Site
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Reading Progress Bar (#rp) */}
            {view === 'post' && (
              <div className="w-full h-1 bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-[#2563eb] to-[#06b6d4] transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}

            {/* Topbar (#bn-date, #tk) */}
            <div className="bg-gradient-to-r from-[#0a1a4d] via-[#1e3fae] to-[#0a1a4d] text-white px-4 py-2 text-xs flex items-center justify-between gap-4">
              <span className="font-semibold whitespace-nowrap shrink-0">28 Nov 2026</span>
              {view !== 'mobile' && (
                <div className="flex-1 truncate text-slate-100">
                  Breaking: {VERIFIED_ARTICLES[0].title}
                </div>
              )}
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-slate-200">YT · FB · TG · X</span>
                <Search className="w-3.5 h-3.5 text-white" />
              </div>
            </div>

            {/* Theme Header */}
            <div className="px-4 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/logo.svg"
                  alt="News BD Tech emblem"
                  className="w-10 h-10 rounded-lg shrink-0"
                />
                <div>
                  <div className={`text-xl font-extrabold tracking-tight ${themeDark ? 'text-[#8fb0ff]' : 'text-[#123a9c]'}`}>
                    News BD Tech
                  </div>
                  <div className={`text-xs ${mutedText}`}>Tech, AI, Cybersecurity & Reviews</div>
                </div>
              </div>

              {view !== 'mobile' && (
                <div className={`text-sm font-semibold hidden md:block text-center leading-tight ${themeDark ? 'text-[#e8edf8]' : 'text-[#0a1a4d]'}`}>
                  Explore Tech.
                  <br />
                  Get Smarter. Stay Ahead.
                </div>
              )}

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setThemeDark((d) => !d)}
                  className="flex items-center bg-[#0a1a4d] rounded-full p-1 cursor-pointer"
                  aria-label="Preview toggle dark mode"
                >
                  <span
                    className={`w-7 h-6 rounded-full flex items-center justify-center ${
                      !themeDark ? 'bg-amber-400 text-slate-950' : 'text-slate-400'
                    }`}
                  >
                    <Sun className="w-3.5 h-3.5" />
                  </span>
                  <span
                    className={`w-7 h-6 rounded-full flex items-center justify-center ${
                      themeDark ? 'bg-blue-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    <Moon className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>

            {/* Sticky Nav (.mainnav) */}
            <div className="px-4 pb-3">
              <div className="flex items-center justify-between gap-3 bg-gradient-to-r from-[#0a1a4d] to-[#123a9c] rounded-2xl px-3 py-2 text-white text-xs font-semibold">
                <div className="flex items-center gap-1 overflow-x-auto">
                  <span className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] whitespace-nowrap">
                    Home
                  </span>
                  <span className="px-3 py-1.5 rounded-xl hover:bg-white/10 whitespace-nowrap">AI Tools</span>
                  <span className="px-3 py-1.5 rounded-xl hover:bg-white/10 whitespace-nowrap">Cyber Security</span>
                  {view !== 'mobile' && (
                    <>
                      <span className="px-3 py-1.5 rounded-xl hover:bg-white/10 whitespace-nowrap">Software</span>
                      <span className="px-3 py-1.5 rounded-xl hover:bg-white/10 whitespace-nowrap">PC &amp; Hardware</span>
                    </>
                  )}
                </div>
                <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#14b8a6] to-[#06b6d4] px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
                  <Bell className="w-3 h-3" />
                  {view === 'mobile' ? '' : 'Subscribe'}
                </span>
              </div>
            </div>

            {/* Body Content */}
            <div className="px-4 pb-6">
              {view === 'post' ? (
                /* Post Details Page View */
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5 pt-2">
                  <div>
                    {/* Breadcrumbs */}
                    <div className={`text-xs mb-3 truncate ${mutedText}`}>
                      Home / {activeSlide.category} / {activeSlide.title}
                    </div>

                    {/* Gradient Post Header (.post-head) */}
                    <div className="rounded-2xl p-6 text-white bg-gradient-to-br from-[#060d2b] to-[#0f2a7a] mb-4">
                      <div className="text-xs font-semibold text-sky-300 mb-2">{activeSlide.category}</div>
                      <h3 className="text-xl sm:text-2xl font-bold leading-snug mb-3">{activeSlide.title}</h3>
                      <div className="text-xs text-slate-300 flex flex-wrap items-center gap-3">
                        <span>News BD Tech</span>
                        <span>·</span>
                        <span>{activeSlide.date}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activeSlide.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Post Card Body */}
                    <div className={`rounded-2xl border p-5 ${cardSurface}`}>
                      <p className="text-sm leading-relaxed mb-4">{activeSlide.excerpt}</p>

                      {/* Simulated Scroll Progress Interactive Slider */}
                      <div className={`p-3 rounded-xl border ${lineBorder} mb-4`}>
                        <div className="flex items-center justify-between text-xs mb-2">
                          <span className={mutedText}>Interactive Reading Progress (#rp)</span>
                          <span className="font-mono font-semibold">{progress}%</span>
                        </div>
                        <input
                          type="range"
                          min={10}
                          max={100}
                          value={progress}
                          onChange={(e) => setProgress(Number(e.target.value))}
                          className="w-full accent-[#2563eb] cursor-pointer"
                          aria-label="Adjust reading progress bar demo"
                        />
                      </div>

                      {/* Share & Copy Bar */}
                      <div className={`flex flex-wrap items-center justify-between gap-3 pt-4 border-t ${lineBorder}`}>
                        <div className="flex items-center gap-2 text-xs font-semibold">
                          <Share2 className="w-3.5 h-3.5 text-[#2563eb]" />
                          <span>Share: Facebook · WhatsApp · X</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyPostLink}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#2563eb] text-white cursor-pointer"
                        >
                          {copiedLink ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedLink ? 'Copied' : 'Copy link'}
                        </button>
                      </div>

                      {/* Prev / Next Navigation */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                        <div className={`p-3 rounded-xl border ${lineBorder} text-xs`}>
                          <div className={`inline-flex items-center gap-1 ${mutedText} mb-1`}>
                            <ArrowLeft className="w-3 h-3" /> Newer post
                          </div>
                          <div className="font-semibold line-clamp-1">{VERIFIED_ARTICLES[1].title}</div>
                        </div>
                        <div className={`p-3 rounded-xl border ${lineBorder} text-xs sm:text-right`}>
                          <div className={`inline-flex items-center gap-1 ${mutedText} mb-1`}>
                            Older post <ArrowRight className="w-3 h-3" />
                          </div>
                          <div className="font-semibold line-clamp-1">{VERIFIED_ARTICLES[2].title}</div>
                        </div>
                      </div>

                      {/* Dual Tabbed Comments */}
                      <div className="mt-5">
                        <div className="flex items-center gap-2 mb-3">
                          <button
                            type="button"
                            onClick={() => setCommentTab('blogger')}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              commentTab === 'blogger'
                                ? 'bg-[#2563eb] border-[#2563eb] text-white'
                                : `${lineBorder} ${mutedText}`
                            }`}
                          >
                            Name or Google
                          </button>
                          <button
                            type="button"
                            onClick={() => setCommentTab('facebook')}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                              commentTab === 'facebook'
                                ? 'bg-[#2563eb] border-[#2563eb] text-white'
                                : `${lineBorder} ${mutedText}`
                            }`}
                          >
                            Facebook
                          </button>
                        </div>
                        <div className={`p-4 rounded-xl border ${lineBorder} text-xs ${mutedText}`}>
                          {commentTab === 'blogger'
                            ? 'Native Blogger comment iframe (#cfr) — Name or Google account commenting.'
                            : 'Integrated Facebook Comments plugin (.fb-comments) inside #cf tab panel.'}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <aside className="space-y-4">
                    <div className={`rounded-2xl border p-4 ${cardSurface}`}>
                      <h4 className="font-bold text-sm mb-3">Popular Posts</h4>
                      <div className="space-y-3">
                        {VERIFIED_ARTICLES.slice(0, 3).map((item, idx) => (
                          <div key={item.id} className={`flex items-start gap-2.5 pb-2.5 border-b last:border-b-0 last:pb-0 ${lineBorder}`}>
                            <span className="w-5 h-5 rounded-full bg-[#2563eb] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold line-clamp-2">{item.title}</div>
                              <div className={`text-[11px] mt-1 ${mutedText}`}>{item.category}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-2xl p-4 text-white bg-gradient-to-br from-[#0d9488] to-[#1d4ed8]">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-sm">Subscribe to our Newsletter</h4>
                        <Mail className="w-4 h-4 text-amber-300" />
                      </div>
                      <p className="text-xs text-blue-100 mb-3">Get the latest updates, tips and offers first.</p>
                      <div className="bg-white text-slate-900 rounded-full px-3 py-1.5 text-xs mb-2">
                        Enter your email...
                      </div>
                      <div className="bg-[#1e40af] text-white text-center rounded-full py-1.5 text-xs font-bold">
                        Subscribe
                      </div>
                    </div>
                  </aside>
                </div>
              ) : (
                /* Homepage Desktop / Mobile View */
                <div className={`grid gap-5 pt-2 ${view === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1fr_280px]'}`}>
                  <div className="min-w-0 space-y-4">
                    {/* Hero Carousel (#hero) */}
                    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#060d2b] via-[#0a1a4d] to-[#1d4ed8] text-white p-6 min-h-[210px] flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-semibold text-cyan-300 mb-2">{activeSlide.category}</div>
                        <h3 className="text-lg sm:text-2xl font-bold leading-snug max-w-xl mb-2">
                          {activeSlide.title}
                        </h3>
                        {view !== 'mobile' && (
                          <p className="text-xs sm:text-sm text-blue-100 line-clamp-2 max-w-lg mb-4">
                            {activeSlide.excerpt}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-4 pt-2">
                        <a
                          href={activeSlide.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-white text-[#0a1a4d] font-bold text-xs px-4 py-2 rounded-full"
                        >
                          Read Article <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setSlideIndex((i) => (i - 1 + VERIFIED_ARTICLES.length) % VERIFIED_ARTICLES.length)
                            }
                            className="w-7 h-7 rounded-full border border-white/30 bg-black/30 flex items-center justify-center cursor-pointer"
                            aria-label="Previous hero slide"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <div className="flex items-center gap-1.5">
                            {VERIFIED_ARTICLES.map((a, idx) => (
                              <button
                                key={a.id}
                                type="button"
                                onClick={() => setSlideIndex(idx)}
                                className={`h-2 rounded-full transition-all cursor-pointer ${
                                  idx === slideIndex ? 'w-6 bg-blue-400' : 'w-2 bg-white/60'
                                }`}
                                aria-label={`Slide ${idx + 1}`}
                              />
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() => setSlideIndex((i) => (i + 1) % VERIFIED_ARTICLES.length)}
                            className="w-7 h-7 rounded-full border border-white/30 bg-black/30 flex items-center justify-center cursor-pointer"
                            aria-label="Next hero slide"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* 7 Quick Category Tiles (#tiles) */}
                    <div
                      className={`rounded-2xl border overflow-x-auto ${cardSurface} ${
                        view === 'mobile' ? 'flex' : 'grid grid-cols-7'
                      }`}
                    >
                      {QUICK_TILES.map((tile) => (
                        <div
                          key={tile.label}
                          className={`py-3 px-2 text-center border-r last:border-r-0 ${lineBorder} ${
                            view === 'mobile' ? 'min-w-[96px] shrink-0' : ''
                          }`}
                        >
                          <div
                            className="text-xs font-extrabold tracking-tight mb-1"
                            style={{ color: tile.color }}
                          >
                            {tile.short}
                          </div>
                          <div className="text-[11px] font-semibold truncate">{tile.label}</div>
                        </div>
                      ))}
                    </div>

                    {/* Recent Section Panel */}
                    <div className={`rounded-2xl border p-4 ${cardSurface}`}>
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-dashed border-slate-300/40">
                        <span className="inline-block bg-gradient-to-r from-[#0a1a4d] to-[#123a9c] text-white text-sm font-bold px-4 py-1.5 rounded-lg">
                          Recent Posts
                        </span>
                        <span className="text-xs font-semibold text-[#2563eb]">View All</span>
                      </div>

                      <div className={`grid gap-4 ${view === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
                        {/* Lead Post (.rbig) */}
                        <div className={`p-3 rounded-xl border ${lineBorder}`}>
                          <div className="aspect-video rounded-lg bg-gradient-to-br from-[#0f2a7a] to-[#06b6d4] mb-3 flex items-end p-3 text-white">
                            <span className="text-xs font-semibold">{VERIFIED_ARTICLES[0].category}</span>
                          </div>
                          <h4 className="font-bold text-sm leading-snug mb-1.5 line-clamp-2">
                            {VERIFIED_ARTICLES[0].title}
                          </h4>
                          <p className={`text-xs line-clamp-2 mb-2 ${mutedText}`}>
                            {VERIFIED_ARTICLES[0].excerpt}
                          </p>
                          <div className={`text-[11px] ${mutedText}`}>
                            {VERIFIED_ARTICLES[0].date} · {VERIFIED_ARTICLES[0].readTime}
                          </div>
                        </div>

                        {/* Secondary List (.rlist) */}
                        <div className="space-y-3">
                          {VERIFIED_ARTICLES.slice(1).map((item) => (
                            <div
                              key={item.id}
                              className={`pb-3 border-b last:border-b-0 last:pb-0 ${lineBorder}`}
                            >
                              <div className="text-[11px] font-semibold mb-0.5" style={{ color: item.accent }}>
                                {item.category}
                              </div>
                              <h5 className="text-xs font-bold leading-snug line-clamp-2">{item.title}</h5>
                              <div className={`text-[11px] mt-1 ${mutedText}`}>{item.date}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Sidebar */}
                  <aside className="space-y-4">
                    <div className={`rounded-2xl border p-4 ${cardSurface}`}>
                      <h4 className="font-bold text-sm mb-3">Popular Posts</h4>
                      <div className="space-y-2.5">
                        {VERIFIED_ARTICLES.slice(0, 3).map((item) => (
                          <div key={item.id} className={`pb-2 border-b last:border-b-0 last:pb-0 ${lineBorder}`}>
                            <div className="text-xs font-semibold line-clamp-2">{item.title}</div>
                            <div className={`text-[11px] mt-0.5 ${mutedText}`}>{item.date}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className={`rounded-2xl border p-4 ${cardSurface}`}>
                      <h4 className="font-bold text-sm mb-2.5">Labels</h4>
                      <div className={`text-xs leading-relaxed ${mutedText}`}>
                        {VERIFIED_LABELS.join(' · ')}
                      </div>
                    </div>
                  </aside>
                </div>
              )}
            </div>

            {/* Footer (.site-footer) */}
            <footer className="bg-gradient-to-r from-[#071238] to-[#0a1a4d] text-slate-300 px-4 py-4 text-xs text-center">
              <div className="font-semibold text-white mb-1">
                &copy; {new Date().getFullYear()} News BD Tech. All rights reserved.
              </div>
              <div className="text-slate-400">
                Developed by{' '}
                <a
                  href={REPO_INFO.orgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-sky-300 hover:text-white hover:underline underline-offset-2 transition-colors"
                >
                  Osman Soft Digital
                </a>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}
