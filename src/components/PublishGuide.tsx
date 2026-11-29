import { useState } from 'react';
import { Check, Copy, ExternalLink, ShieldCheck, Terminal } from 'lucide-react';
import { PROTECTION_RULES, REPO_INFO } from '../data/themePresentation';

export function PublishGuide() {
  const [copiedDesc, setCopiedDesc] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const publishCommands = `# 1. Inside your repository folder containing your untouched XML template:
#    news-bd-tech-template.xml
mkdir -p assets/screenshots

# 2. Ensure README.md, THEME_PROTECTION_POLICY.md, and assets/
#    (banner.svg, logo.svg, logo.jpg) plus your authentic screenshots:
#    assets/screenshots/homepage-desktop.png
#    assets/screenshots/mobile-view.png
#    assets/screenshots/dark-mode.png
#    assets/screenshots/post-details.png
#    assets/screenshots/sidebar-footer.png

# 3. Initialize Git and push to Osman-Soft-Digital/OSD-Tech-Theme:
git init -b main
git add news-bd-tech-template.xml README.md THEME_PROTECTION_POLICY.md assets/
git commit -m "feat: publish News BD Tech (OSD-Tech-Theme) with official README and branding"

# 4. Create & push via GitHub CLI (or create empty repo on github.com first):
gh repo create Osman-Soft-Digital/OSD-Tech-Theme --public \\
  --description "${REPO_INFO.suggestedDescription}" \\
  --source=. --remote=origin --push`;

  const copyDescription = () => {
    navigator.clipboard?.writeText(REPO_INFO.suggestedDescription);
    setCopiedDesc(true);
    setTimeout(() => setCopiedDesc(false), 1800);
  };

  const copyCommands = () => {
    navigator.clipboard?.writeText(publishCommands);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <section id="publish-guide" className="py-16 border-t border-slate-200 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto px-6 space-y-12">
        {/* Developer Identity Protection */}
        <div>
          <p className="text-sm font-medium text-blue-700 mb-2">03. Developer Identity Protection</p>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Copyright &amp; Ownership Policy (Osman-Soft-Digital)
          </h2>
          <p className="text-slate-600 mt-2 max-w-2xl leading-relaxed">
            এই ৭টি নিয়ম <span className="font-mono text-sm text-slate-900">README.md</span> এবং{' '}
            <span className="font-mono text-sm text-slate-900">THEME_PROTECTION_POLICY.md</span> ফাইলে
            স্পষ্টভাবে যুক্ত করা হয়েছে, যাতে থিমের মালিকানা ও ডেভেলপার পরিচিতি সর্বদা সুরক্ষিত থাকে।
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            {PROTECTION_RULES.map((rule, idx) => (
              <div
                key={rule}
                className="rounded-xl border border-slate-200 bg-white p-5 flex items-start gap-3.5"
              >
                <ShieldCheck className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-mono font-semibold text-slate-500 mb-1 tabular-nums">
                    Rule 0{idx + 1}
                  </div>
                  <p className="text-sm font-medium text-slate-800 leading-relaxed">{rule}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Repository Description & CLI Publishing Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900">GitHub Repository Metadata</h3>
              <p className="text-sm text-slate-600 mt-1">
                GitHub-এ নতুন Repository তৈরি করার পর About / Description ফিল্ডে এই তথ্যগুলো বসান।
              </p>
            </div>

            <dl className="space-y-3 text-sm border-t border-slate-200 pt-4">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Organization</dt>
                <dd className="font-semibold text-slate-900">{REPO_INFO.organization}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Repository Name</dt>
                <dd className="font-mono font-semibold text-blue-700">{REPO_INFO.repoName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Website URL</dt>
                <dd className="truncate">
                  <a
                    href={REPO_INFO.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 font-medium hover:underline"
                  >
                    news-bd-tech.blogspot.com
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-700">Repository Description</span>
                <button
                  type="button"
                  onClick={copyDescription}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 cursor-pointer"
                >
                  {copiedDesc ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedDesc ? 'Copied' : 'Copy'}
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3">
                {REPO_INFO.suggestedDescription}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0b1120] text-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Publish Commands for Osman-Soft-Digital/OSD-Tech-Theme</span>
              </div>
              <button
                type="button"
                onClick={copyCommands}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedCmd ? 'Copied' : 'Copy Commands'}
              </button>
            </div>
            <pre className="p-5 text-xs leading-relaxed font-mono text-slate-200 overflow-x-auto">
              {publishCommands}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
