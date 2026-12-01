import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileCode2, Eye, Shield } from 'lucide-react';
import {
  POLICY_MARKDOWN,
  README_MARKDOWN,
  REPO_INFO,
  RESPONSIVE_BREAKPOINTS,
  WIDGET_SETUP,
} from '../data/themePresentation';

type StudioTab = 'rendered' | 'readme-raw' | 'policy-raw';

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ReadmeStudio() {
  const [tab, setTab] = useState<StudioTab>('rendered');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyContent = (key: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <section id="readme-studio" className="py-16 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-medium text-blue-700 mb-2">02. GitHub Repository Presentation</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              README.md &amp; Visual Branding Studio
            </h2>
            <p className="text-slate-600 mt-2 max-w-2xl leading-relaxed">
              Inspect the rendered GitHub landing page, copy the complete Markdown source, or download the
              ready-to-commit files and vector assets for{' '}
              <span className="font-mono text-sm text-slate-800">Osman-Soft-Digital/OSD-Tech-Theme</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="/news-bd-tech-template.xml"
              download="news-bd-tech-template.xml"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#2563eb] text-white hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Download Theme (.xml)
            </a>

            <button
              type="button"
              onClick={() =>
                copyContent('readme', tab === 'policy-raw' ? POLICY_MARKDOWN : README_MARKDOWN)
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0a1a4d] text-white hover:bg-[#123a9c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedKey === 'readme' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === 'readme'
                ? 'Copied'
                : tab === 'policy-raw'
                  ? 'Copy Policy Markdown'
                  : 'Copy README.md'}
            </button>

            <button
              type="button"
              onClick={() => downloadTextFile('README.md', README_MARKDOWN)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download README.md
            </button>

            <button
              type="button"
              onClick={() => downloadTextFile('THEME_PROTECTION_POLICY.md', POLICY_MARKDOWN)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download Policy
            </button>
          </div>
        </div>

        {/* Asset Download Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="rounded-xl border border-blue-200 p-4 flex items-center justify-between gap-4 bg-blue-50/50">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">Blogger Theme XML</div>
              <div className="text-xs font-mono text-slate-600 truncate">news-bd-tech-template.xml</div>
            </div>
            <a
              href="/news-bd-tech-template.xml"
              download="news-bd-tech-template.xml"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[#2563eb] text-white hover:bg-blue-700 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              XML
            </a>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4 bg-slate-50/70">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">Horizontal Banner</div>
              <div className="text-xs font-mono text-slate-500 truncate">assets/banner.svg · 1280×420</div>
            </div>
            <a
              href="/assets/banner.svg"
              download="banner.svg"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              SVG
            </a>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4 bg-slate-50/70">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">Vector Brand Logo</div>
              <div className="text-xs font-mono text-slate-500 truncate">assets/logo.svg · 128×128</div>
            </div>
            <a
              href="/assets/logo.svg"
              download="logo.svg"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              SVG
            </a>
          </div>

          <div className="rounded-xl border border-slate-200 p-4 flex items-center justify-between gap-4 bg-slate-50/70">
            <div className="min-w-0">
              <div className="text-sm font-semibold text-slate-900">Brand Emblem Raster</div>
              <div className="text-xs font-mono text-slate-500 truncate">assets/logo.jpg · 1:1</div>
            </div>
            <a
              href="/assets/logo.jpg"
              download="logo.jpg"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              JPG
            </a>
          </div>
        </div>

        {/* Tabs */}
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 mb-6">
          <button
            type="button"
            onClick={() => setTab('rendered')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'rendered'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            Rendered GitHub View
          </button>
          <button
            type="button"
            onClick={() => setTab('readme-raw')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'readme-raw'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileCode2 className="w-3.5 h-3.5" />
            Raw README.md
          </button>
          <button
            type="button"
            onClick={() => setTab('policy-raw')}
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === 'policy-raw'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            THEME_PROTECTION_POLICY.md
          </button>
        </div>

        {/* Viewer Box */}
        {tab === 'rendered' ? (
          <div className="rounded-2xl border border-slate-200 overflow-hidden bg-white">
            {/* GitHub File Bar */}
            <div className="flex items-center justify-between px-6 py-3 bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-600">
              <span>Osman-Soft-Digital / OSD-Tech-Theme / README.md</span>
              <span>14 Sections · Verified</span>
            </div>

            <div className="p-6 sm:p-10 max-w-4xl mx-auto space-y-10">
              {/* Centered Banner + Logo Header */}
              <div className="text-center space-y-5">
                <img
                  src="/assets/banner.svg"
                  alt="News BD Tech — Professional Blogger Template Banner"
                  className="w-full rounded-xl border border-slate-200"
                />
                <div className="flex justify-center">
                  <img
                    src="/assets/logo.jpg"
                    alt="News BD Tech Logo Emblem"
                    className="w-20 h-20 rounded-2xl border border-slate-200 object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-3xl font-extrabold text-slate-900">
                    News BD Tech — Professional Blogger Template
                  </h3>
                  <p className="text-slate-600 mt-2 max-w-2xl mx-auto">
                    Modern, High-Speed Responsive Technology &amp; Digital News Blogger Theme engineered by{' '}
                    <a
                      href={REPO_INFO.orgUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 font-semibold hover:underline"
                    >
                      Osman-Soft-Digital
                    </a>
                    .
                  </p>
                </div>

                {/* Metadata line + Primary Live Demo action */}
                <div className="text-xs text-slate-500">
                  Blogger XML · Responsive Mobile-First · Light &amp; Dark Mode · Hind Siliguri + Plus Jakarta Sans · Proprietary
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={REPO_INFO.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Open Live Demo (news-bd-tech.blogspot.com)
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href="/news-bd-tech-template.xml"
                    download="news-bd-tech-template.xml"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0a1a4d] text-white text-sm font-semibold hover:bg-[#123a9c] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Theme (.xml)
                  </a>
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* Responsive Breakpoints Table */}
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">Responsive Design Breakpoints</h4>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Viewport</th>
                        <th className="py-3 px-4 font-semibold">Target Devices</th>
                        <th className="py-3 px-4 font-semibold">Verified Layout Behavior</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {RESPONSIVE_BREAKPOINTS.map((bp) => (
                        <tr key={bp.range}>
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-blue-700 whitespace-nowrap">
                            {bp.range}
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-900">{bp.device}</td>
                          <td className="py-3 px-4 text-slate-600">{bp.behavior}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Widget Setup Table */}
              <div>
                <h4 className="text-xl font-bold text-slate-900 mb-4">Blogger Layout Widget Mapping</h4>
                <div className="overflow-x-auto border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <tr>
                        <th className="py-3 px-4 font-semibold">Widget / ID</th>
                        <th className="py-3 px-4 font-semibold">Role</th>
                        <th className="py-3 px-4 font-semibold">Setup Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {WIDGET_SETUP.map((w) => (
                        <tr key={w.id}>
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 whitespace-nowrap">
                            {w.id}
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-800">{w.role}</td>
                          <td className="py-3 px-4 text-slate-600">{w.instructions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800 text-xs font-mono text-slate-400">
              <span>{tab === 'readme-raw' ? 'README.md' : 'THEME_PROTECTION_POLICY.md'}</span>
              <span>UTF-8 Markdown</span>
            </div>
            <pre className="p-6 text-xs leading-relaxed overflow-x-auto max-h-[600px] overflow-y-auto font-mono text-slate-200">
              {tab === 'readme-raw' ? README_MARKDOWN : POLICY_MARKDOWN}
            </pre>
          </div>
        )}
      </div>
    </section>
  );
}
