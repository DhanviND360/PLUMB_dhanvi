import React, { useEffect, useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BentoShowcaseBand } from '../components/landing/BentoShowcaseBand';
import { HeroScopeStage } from '../components/landing/HeroScopeStage';
import { MarginSimulatorBand } from '../components/landing/MarginSimulatorBand';
import { WalkthroughModal } from '../components/landing/WalkthroughModal';
import { PlumbLogo } from '../components/PlumbLogo';
import { usePlumb } from '../store/PlumbContext';

const PROOF_STATS = [
  {
    value: '87%',
    label: 'of agencies lose $1K–$5K/mo to unbilled scope creep',
  },
  {
    value: '19% → 12%',
    label: 'average net margin drop past 10 employees',
  },
  {
    value: '26.5%',
    label: 'of project tasks ever have time logged',
  },
  {
    value: '$0',
    label: 'extra seat cost for rotating contractors',
  },
];

const CHANNELS = [
  'WhatsApp',
  'Gmail',
  'Slack',
  'Google Drive',
  'Figma',
  'GitHub',
];

const COMPARISON_COLS = [
  {
    name: 'Traditional Agency Suites',
    examples: 'Teamwork, Productive, Scoro',
    featured: false,
    rows: [
      { label: 'Setup', value: 'Full workspace migration', ok: false },
      { label: 'Effort tracking', value: 'Manual timesheets', ok: false },
      { label: 'Scope protection', value: 'After-the-fact overruns', ok: false },
      { label: 'Outbound gating', value: 'Disconnected CRM', ok: false },
      { label: 'Contractor pricing', value: 'Per-seat monthly tax', ok: false },
    ],
  },
  {
    name: 'AI Employee Wrappers',
    examples: 'Generic SDR & inbox bots',
    featured: false,
    rows: [
      { label: 'Setup', value: 'Shallow inbox plugin', ok: false },
      { label: 'Effort tracking', value: 'Blind to delivery load', ok: false },
      { label: 'Scope protection', value: 'No signed SOW memory', ok: false },
      { label: 'Outbound gating', value: 'Pitches overworked pods', ok: false },
      { label: 'Guardrails', value: 'Autonomous sending risk', ok: false },
    ],
  },
  {
    name: 'Plumb Overlay',
    examples: 'Passive commercial supervisor',
    featured: true,
    rows: [
      { label: 'Setup', value: 'Zero migration overlay', ok: true },
      { label: 'Effort tracking', value: 'Passive artifact audit', ok: true },
      { label: 'Scope protection', value: 'Live clause-level firewall', ok: true },
      { label: 'Outbound gating', value: 'Margin & capacity gated', ok: true },
      { label: 'Contractor pricing', value: '$299/mo flat, unlimited', ok: true },
    ],
  },
];

const TRUST_PILLARS = [
  {
    title: 'Draft-Only Guardrails',
    body: 'Never emails a client without one-click founder approval. Every quote, reply, and outbound draft pauses for you.',
  },
  {
    title: 'Zero Timesheets',
    body: 'Reconstructs real delivery effort passively from Figma edits, Git commits, Drive revisions, and client threads.',
  },
  {
    title: 'Read-First Privacy',
    body: 'Scoped read-first connectors over the tools your agency already uses, revocable in a single click anytime.',
  },
];

const PRICING_INCLUSIONS = [
  'Scope-Creep Firewall',
  'Passive Delivery Audits',
  'Daily Profit Guru Memo',
  'Margin-Gated Outreach Drafts',
  'Mobile WhatsApp Approvals',
  'Dedicated Read-Only Guardrails',
];

export const LandingPageView: React.FC = () => {
  const { setRoute } = usePlumb();
  const [navTheme, setNavTheme] = useState<'dark' | 'light'>('dark');
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  const startOnboarding = () => setRoute('onboarding');
  const launchDemo = () => setRoute('scope-firewall');

  // Switch sticky navbar translucency cleanly based on active band beneath it
  useEffect(() => {
    const updateNavTheme = () => {
      const bands = Array.from(
        document.querySelectorAll<HTMLElement>('[data-band]')
      );
      const probeY = 48;
      for (const band of bands) {
        const rect = band.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          setNavTheme(band.dataset.band === 'light' ? 'light' : 'dark');
          return;
        }
      }
      setNavTheme('dark');
    };

    updateNavTheme();
    window.addEventListener('scroll', updateNavTheme, { passive: true });
    window.addEventListener('resize', updateNavTheme, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateNavTheme);
      window.removeEventListener('resize', updateNavTheme);
    };
  }, []);

  const isLightNav = navTheme === 'light';

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F5F7] selection:bg-[#22C55E]/25 selection:text-white">
      {/* Floating Minimal Adaptive Navbar (64px) */}
      <header
        className={`fixed top-0 inset-x-0 z-40 h-16 backdrop-blur-md transition-colors duration-200 border-b ${
          isLightNav
            ? 'bg-[#F5F5F7]/[0.82] border-black/[0.07] text-[#0A0A0B]'
            : 'bg-[#09090B]/[0.78] border-white/[0.08] text-[#F5F5F7]'
        }`}
      >
        <div className="max-w-[1240px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          {/* Left: Plumb mark + wordmark */}
          <a
            href="#top"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 hover:opacity-80 transition-opacity"
          >
            <PlumbLogo color={isLightNav ? '#0A0A0B' : '#F5F5F7'} size={16} />
            <span className="font-jakarta font-semibold text-[16px] tracking-[-0.02em]">
              Plumb
            </span>
          </a>

          {/* Center: 4 calm links */}
          <nav
            aria-label="Primary"
            className={`hidden md:flex items-center gap-7 text-[13px] font-medium ${
              isLightNav ? 'text-[#52525B]' : 'text-[#A1A1AA]'
            }`}
          >
            <a
              href="#how-it-works"
              className={`whitespace-nowrap shrink-0 transition-colors ${
                isLightNav ? 'hover:text-[#0A0A0B]' : 'hover:text-[#F5F5F7]'
              }`}
            >
              How It Works
            </a>
            <button
              type="button"
              onClick={launchDemo}
              className={`whitespace-nowrap shrink-0 transition-colors ${
                isLightNav ? 'hover:text-[#0A0A0B]' : 'hover:text-[#F5F5F7]'
              }`}
            >
              Live Demo
            </button>
            <a
              href="#roi"
              className={`whitespace-nowrap shrink-0 transition-colors ${
                isLightNav ? 'hover:text-[#0A0A0B]' : 'hover:text-[#F5F5F7]'
              }`}
            >
              ROI
            </a>
            <a
              href="#pricing"
              className={`whitespace-nowrap shrink-0 transition-colors ${
                isLightNav ? 'hover:text-[#0A0A0B]' : 'hover:text-[#F5F5F7]'
              }`}
            >
              Pricing
            </a>
          </nav>

          {/* Right: Sign In text link + primary pill CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={launchDemo}
              className={`hidden sm:inline text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                isLightNav
                  ? 'text-[#52525B] hover:text-[#0A0A0B]'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={startOnboarding}
              className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                isLightNav
                  ? 'bg-[#09090B] text-white hover:bg-[#1F1F23]'
                  : 'bg-white text-[#09090B] hover:bg-[#E5E5EA]'
              }`}
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Band 1 — Dark Cinema Hero */}
        <section
          data-band="dark"
          className="bg-[#09090B] text-[#F5F5F7] min-h-[92vh] pt-[124px] pb-16 sm:pb-24 flex flex-col justify-between items-center text-center"
        >
          <div className="max-w-[920px] mx-auto px-4 sm:px-6 flex flex-col items-center gap-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-[#131316] font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#22C55E]"
                aria-hidden="true"
              />
              Main Feature: Scope-Creep Firewall · Draft-Only
            </span>

            <h1 className="lp-hero-h1 text-[#F5F5F7]">
              Stop donating your margin.
            </h1>

            <p className="text-[18px] sm:text-[20px] leading-[1.5] text-[#A1A1AA] max-w-[58ch]">
              Clients ask for “one quick favor” on WhatsApp or email. Your team says yes. Plumb checks every request against your signed contract, catches unpaid extras before work starts, and drafts a polite quote for one-click approval.
            </p>

            <div className="flex flex-col items-center gap-3 pt-2">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={startOnboarding}
                  className="px-[28px] py-[13px] rounded-full bg-white text-[#09090B] text-[15px] font-medium hover:bg-[#E5E5EA] transition-colors whitespace-nowrap"
                >
                  Get Started
                </button>
                <button
                  type="button"
                  onClick={launchDemo}
                  className="px-[26px] py-[13px] rounded-full bg-transparent text-[#F5F5F7] border border-white/20 text-[15px] font-medium hover:bg-white/[0.06] transition-colors whitespace-nowrap"
                >
                  Try Sample Agency
                </button>
              </div>
              <button
                type="button"
                onClick={() => setWalkthroughOpen(true)}
                className="text-[13px] font-medium text-[#A1A1AA] hover:text-[#F5F5F7] underline underline-offset-4 transition-colors"
              >
                Watch 90s walkthrough
              </button>
            </div>
          </div>

          <HeroScopeStage />
        </section>

        {/* Band 2 — Light Studio Proof Strip */}
        <section
          data-band="light"
          className="bg-[#F5F5F7] text-[#0A0A0B] py-20 sm:py-24 px-4 sm:px-6 border-b border-black/[0.06]"
        >
          <div className="max-w-[1160px] mx-auto flex flex-col gap-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.08]">
              {PROOF_STATS.map((stat, i) => (
                <div
                  key={stat.value}
                  className={`flex flex-col gap-2.5 py-6 sm:py-2 ${
                    i === 0 ? 'lg:pr-8' : 'lg:px-8'
                  } ${i === 3 ? 'lg:pr-0' : ''} sm:px-6`}
                >
                  <span className="lp-stat-num text-[#0A0A0B]">{stat.value}</span>
                  <p className="text-[14px] leading-[1.45] text-[#52525B] max-w-[24ch]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Plain-English 3-Step Intro */}
            <div className="rounded-[24px] bg-white border border-black/[0.06] p-7 sm:p-9 grid grid-cols-1 md:grid-cols-3 gap-7">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  Step 1
                </span>
                <h3 className="font-jakarta text-[18px] font-semibold tracking-[-0.02em] text-[#0A0A0B]">
                  Connect inbox &amp; contract
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#52525B]">
                  Link WhatsApp, Gmail, or Slack alongside your signed SOW PDF. Read-only, zero migration.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#15803D]">
                  Step 2 · Main Feature
                </span>
                <h3 className="font-jakarta text-[18px] font-semibold tracking-[-0.02em] text-[#0A0A0B]">
                  Scope Firewall flags unpaid extras
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#52525B]">
                  Before your team starts a “quick favor,” Plumb highlights the exact contract clause it breaks.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  Step 3
                </span>
                <h3 className="font-jakarta text-[18px] font-semibold tracking-[-0.02em] text-[#0A0A0B]">
                  Approve the quote in one click
                </h3>
                <p className="text-[14.5px] leading-[1.55] text-[#52525B]">
                  Review the drafted change order and send — or absorb as goodwill. Nothing sends without you.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center text-center gap-6 pt-2">
              <p className="text-[16px] sm:text-[17px] leading-[1.55] text-[#52525B] max-w-[54ch]">
                Your team shouldn&apos;t migrate to another workspace. Plumb sits quietly over the tools you already open every day.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-jakarta text-[14px] sm:text-[15px] font-medium tracking-[-0.01em] text-[#71717A]">
                {CHANNELS.map((ch, idx) => (
                  <React.Fragment key={ch}>
                    <span>{ch}</span>
                    {idx < CHANNELS.length - 1 && (
                      <span className="text-black/20" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Band 3 — Light Asymmetric Bento Showcase */}
        <BentoShowcaseBand />

        {/* Band 4 — Dark Interactive Margin Simulator */}
        <MarginSimulatorBand onLaunchDemo={launchDemo} />

        {/* Band 5 — Light Comparison Matrix + Trust Pillars */}
        <section
          data-band="light"
          className="bg-[#F5F5F7] text-[#0A0A0B] py-24 sm:py-28 px-4 sm:px-6 border-b border-black/[0.06]"
        >
          <div className="max-w-[1160px] mx-auto flex flex-col gap-16">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Why Existing Tools Miss This
              </span>
              <h2 className="lp-section-h2 text-[#0A0A0B]">
                Built for how small agencies actually work.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
              {COMPARISON_COLS.map((col) => (
                <article
                  key={col.name}
                  className={`rounded-[24px] p-7 sm:p-8 flex flex-col gap-6 border ${
                    col.featured
                      ? 'bg-white border-black/[0.08] border-t-2 border-t-[#0A0A0B]'
                      : 'bg-[#EFEFF2]/70 border-black/[0.06]'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <h3 className="font-jakarta text-xl font-semibold tracking-[-0.02em] text-[#0A0A0B]">
                      {col.name}
                    </h3>
                    <p className="text-[13.5px] text-[#71717A]">{col.examples}</p>
                  </div>

                  <div className="flex flex-col divide-y divide-black/[0.06]">
                    {col.rows.map((r) => (
                      <div
                        key={r.label}
                        className="py-3.5 flex items-baseline justify-between gap-3"
                      >
                        <span className="font-mono text-[11px] text-[#71717A] shrink-0">
                          {r.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-2 text-right text-[13.5px] font-medium ${
                            r.ok ? 'text-[#0A0A0B]' : 'text-[#52525B]'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              r.ok ? 'bg-[#15803D]' : 'bg-black/20'
                            }`}
                            aria-hidden="true"
                          />
                          {r.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* 3 Calm Trust Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-black/[0.08]">
              {TRUST_PILLARS.map((pillar) => (
                <div key={pillar.title} className="flex flex-col gap-2">
                  <p className="text-[15px] leading-[1.55] text-[#52525B]">
                    <strong className="font-semibold text-[#0A0A0B]">
                      {pillar.title}.
                    </strong>{' '}
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 6 — Light Minimal Centerpiece Pricing */}
        <section
          id="pricing"
          data-band="light"
          className="bg-[#F5F5F7] text-[#0A0A0B] py-24 sm:py-28 px-4 sm:px-6"
        >
          <div className="max-w-[760px] mx-auto">
            <div className="rounded-[28px] bg-white border border-black/[0.07] p-8 sm:p-12 lg:p-14 flex flex-col items-center text-center gap-8">
              <div className="flex flex-col items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  Flat Overlay Plan
                </span>
                <div className="flex items-baseline gap-1.5">
                  <span className="font-jakarta text-[56px] sm:text-[68px] font-semibold tracking-[-0.04em] leading-none text-[#0A0A0B] tabular-nums">
                    $299
                  </span>
                  <span className="font-mono text-sm text-[#71717A]">/month</span>
                </div>
                <p className="text-[16px] leading-[1.55] text-[#52525B] max-w-[44ch]">
                  Unlimited team members &amp; rotating contractors. Connects WhatsApp, Gmail, Slack, Drive, Figma &amp; GitHub.
                </p>
              </div>

              <div className="w-full max-w-[540px] pt-8 border-t border-black/[0.07] grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-left">
                {PRICING_INCLUSIONS.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-[14.5px] text-[#0A0A0B]">
                    <Check
                      className="w-4 h-4 text-[#15803D] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={launchDemo}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#09090B] text-white text-[15px] font-medium hover:bg-[#1F1F23] transition-colors whitespace-nowrap"
                >
                  <span>Launch Interactive Sandbox</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <p className="text-[13px] text-[#71717A]">
                  Pays for itself the first time it catches a single $1,500 out-of-scope ask.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Band 7 — Dark Keynote Climax CTA */}
        <section
          data-band="dark"
          className="bg-[#09090B] text-[#F5F5F7] py-32 sm:py-36 px-4 sm:px-6 text-center"
        >
          <div className="max-w-[780px] mx-auto flex flex-col items-center gap-7">
            <h2 className="lp-section-h2 text-[#F5F5F7]">
              Know every dollar before the invoice goes out.
            </h2>
            <p className="text-[18px] leading-[1.5] text-[#A1A1AA] max-w-[52ch]">
              Explore the live Northstar Creative sandbox directly—no signup, no workspace migration, and zero login wall.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={startOnboarding}
                className="px-[28px] py-[13px] rounded-full bg-white text-[#09090B] text-[15px] font-medium hover:bg-[#E5E5EA] transition-colors whitespace-nowrap"
              >
                Get Started
              </button>
              <button
                type="button"
                onClick={launchDemo}
                className="px-[26px] py-[13px] rounded-full bg-transparent text-[#F5F5F7] border border-white/20 text-[15px] font-medium hover:bg-white/[0.06] transition-colors whitespace-nowrap"
              >
                Try Sample Agency
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer
        data-band="dark"
        className="bg-[#09090B] text-[#71717A] border-t border-white/[0.08] py-10 px-4 sm:px-6"
      >
        <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
          <div className="flex items-center gap-2.5 text-[#F5F5F7]">
            <PlumbLogo color="#F5F5F7" size={14} />
            <span className="font-jakarta font-semibold tracking-[-0.02em]">
              Plumb
            </span>
            <span className="text-[#71717A] font-normal ml-1">
              · Zero-migration commercial overlay
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#how-it-works" className="hover:text-[#F5F5F7] transition-colors">
              How It Works
            </a>
            <a href="#roi" className="hover:text-[#F5F5F7] transition-colors">
              ROI
            </a>
            <a href="#pricing" className="hover:text-[#F5F5F7] transition-colors">
              Pricing
            </a>
            <button
              type="button"
              onClick={launchDemo}
              className="hover:text-[#F5F5F7] transition-colors"
            >
              Live Demo
            </button>
          </div>

          <span className="font-mono text-[11px] tabular-nums">
            © 2026 Plumb
          </span>
        </div>
      </footer>

      <WalkthroughModal
        open={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        onOpenRoute={(target) => setRoute(target)}
      />
    </div>
  );
};
