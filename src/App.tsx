import { Download, ExternalLink, FileCode2, FolderGit2 } from 'lucide-react';
import { REPO_INFO } from './data/themePresentation';
import { ThemePreview } from './components/ThemePreview';
import { ReadmeStudio } from './components/ReadmeStudio';
import { PublishGuide } from './components/PublishGuide';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="text-lg font-extrabold tracking-tight text-[#0a1a4d] whitespace-nowrap shrink-0"
          >
            News BD Tech
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#overview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#theme-preview"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Theme Preview
            </a>
            <a
              href="#readme-studio"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              README Studio
            </a>
            <a
              href="#publish-guide"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Publish Guide
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={REPO_INFO.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#2563eb] rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              Live Demo
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section id="overview" className="py-12 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="text-xs font-medium text-slate-500">
                  Osman-Soft-Digital · Repository: OSD-Tech-Theme · Blogger XML Theme
                </div>

                <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-[1.12] tracking-tight text-slate-900">
                  News BD Tech — Professional Blogger Template
                </h1>

                <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                  আপনার <strong className="text-slate-900">News BD Tech — Professional Blogger Template</strong>{' '}
                  থিমটি GitHub Organization-এ আন্তর্জাতিক মানের একটি প্রজেক্ট হিসেবে প্রকাশ করার জন্য সম্পূর্ণ{' '}
                  <span className="font-mono text-sm text-slate-800">README.md</span>, Custom Banner, Brand
                  Logo এবং Developer Identity Protection ডকুমেন্টেশন প্রস্তুত করা হয়েছে।
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="/news-bd-tech-template.xml"
                    download="news-bd-tech-template.xml"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563eb] rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4" />
                    Download Theme (.xml)
                  </a>
                  <a
                    href="#readme-studio"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0a1a4d] rounded-lg hover:bg-[#123a9c] transition-colors whitespace-nowrap shrink-0"
                  >
                    <FileCode2 className="w-4 h-4" />
                    README &amp; Assets
                  </a>
                  <a
                    href="#publish-guide"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <FolderGit2 className="w-4 h-4" />
                    Publish Guide
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <img
                    src="/assets/banner.svg"
                    alt="News BD Tech — Professional Blogger Template Banner"
                    className="w-full rounded-xl border border-slate-200"
                  />
                  <div className="flex items-center justify-between gap-4 px-2 pt-3 pb-1">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src="/assets/logo.jpg"
                        alt="News BD Tech Logo"
                        className="w-9 h-9 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 truncate">
                          Osman-Soft-Digital / OSD-Tech-Theme
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          Custom Banner (SVG) · Brand Logo (SVG &amp; JPG) · Policy Docs
                        </div>
                      </div>
                    </div>
                    <a
                      href={REPO_INFO.orgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
                    >
                      GitHub Org ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Source Preservation Notice */}
            <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="text-sm text-slate-700 leading-relaxed">
                <strong className="text-slate-900">Source Integrity &amp; Publishing Note:</strong> আপনার দেওয়া মূল
                Blogger XML টেমপ্লেট ফাইলটি একদম অপরিবর্তিত অবস্থায়{' '}
                <span className="font-mono text-xs mx-1">news-bd-tech-template.xml</span> হিসেবে সংরক্ষণ করা হয়েছে।
                কোনো HTML, CSS, JavaScript বা XML কোড পরিবর্তন করা হয়নি—শুধু এর কাঠামো অনুযায়ী{' '}
                <span className="font-mono text-xs mx-1">README.md</span>, ডকুমেন্টেশন, ব্যানার ও প্রিভিউ সাজানো হয়েছে।
              </div>
              <a
                href={REPO_INFO.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
              >
                Verify Live Demo ↗
              </a>
            </div>
          </div>
        </section>

        {/* Section 1: Verified Live Theme Preview */}
        <ThemePreview />

        {/* Section 2: README.md & Branding Studio */}
        <ReadmeStudio />

        {/* Section 3: Developer Identity Protection & GitHub Publish Guide */}
        <PublishGuide />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <div>
              &copy; {new Date().getFullYear()} News BD Tech — Professional Blogger Template (OSD-Tech-Theme). All rights reserved.
            </div>
            <div className="mt-1">
              Developed by{' '}
              <a
                href={REPO_INFO.orgUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-800 hover:text-blue-700 hover:underline underline-offset-2 transition-colors"
              >
                Osman-Soft-Digital
              </a>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={REPO_INFO.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              GitHub Organization
            </a>
            <a
              href={REPO_INFO.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition-colors"
            >
              Live Demo
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
