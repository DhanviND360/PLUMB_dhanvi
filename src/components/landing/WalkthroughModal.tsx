import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Pause, Play, X } from 'lucide-react';
import { RouteId } from '../../types/plumb';

interface WalkthroughChapter {
  id: string;
  index: string;
  duration: string;
  title: string;
  summary: string;
  proofLabel: string;
  proofValue: string;
  detailLine: string;
  highlights: { label: string; value: string; tone?: 'green' | 'amber' | 'red' }[];
  targetRoute: RouteId;
  ctaLabel: string;
}

const CHAPTERS: WalkthroughChapter[] = [
  {
    id: 'scope',
    index: '01 / 05',
    duration: '0:00 – 0:18',
    title: 'Real-Time Scope-Creep Firewall',
    summary:
      'Every incoming WhatsApp, Gmail, or Slack ask is checked against the exact signed SOW PDF before work begins—flagging exclusions and drafting a polite change order.',
    proofLabel: 'Kestrel Labs · §4.2 · Page 6',
    proofValue: '+$2,400 Drafted',
    detailLine: '“Could we whip up an extra microsite page before Tuesday?”',
    highlights: [
      { label: 'Scope Match', value: 'Excluded extra page', tone: 'red' },
      { label: 'Est. Effort', value: '16 hrs × $150/hr' },
      { label: 'Execution Mode', value: 'Draft-Only · Founder Approval', tone: 'green' },
    ],
    targetRoute: 'scope-firewall',
    ctaLabel: 'Open Scope Firewall',
  },
  {
    id: 'audit',
    index: '02 / 05',
    duration: '0:18 – 0:36',
    title: 'Passive Delivery Audit',
    summary:
      'Plumb compares claimed statuses against real execution artifacts—Figma edits, Drive revisions, Git commits, and client reply lag. It only pings when reality contradicts the plan.',
    proofLabel: 'Homepage v3 · Maya Lin',
    proofValue: '0 edits in 72h',
    detailLine: 'Claimed “In Review (80%)” on Monday standup, but Figma file has zero edits since Friday.',
    highlights: [
      { label: 'Claimed Status', value: 'In Review (80%)' },
      { label: 'Passive Signal', value: 'Figma silent · 72h', tone: 'amber' },
      { label: 'Action Queued', value: 'Targeted Slack DM draft' },
    ],
    targetRoute: 'delivery-audit',
    ctaLabel: 'Open Delivery Audit',
  },
  {
    id: 'profit',
    index: '03 / 05',
    duration: '0:36 – 0:54',
    title: 'Blunt Profit Guru Brief',
    summary:
      'Without asking anyone to start a timer, Plumb reconstructs effective hourly rates and gross margins across every retainer and delivers a crisp five-line morning memo.',
    proofLabel: 'Northstar Creative · 9 People',
    proofValue: '11.4% → 21.7%',
    detailLine: 'Repricing Kestrel Labs ($53/hr) and approving $6,400 in pending scope lifts net margin by 10.3 points.',
    highlights: [
      { label: 'Kestrel Labs', value: '$53/hr (-4.8% margin)', tone: 'red' },
      { label: 'Solis Roasters', value: '$155/hr (64.6% margin)', tone: 'green' },
      { label: 'Manual Timesheets', value: 'Zero required' },
    ],
    targetRoute: 'profit-guru',
    ctaLabel: 'Open Profit Guru',
  },
  {
    id: 'growth',
    index: '04 / 05',
    duration: '0:54 – 1:12',
    title: 'Capacity- & Margin-Gated Outreach',
    summary:
      'Sales never pitches an overworked or unprofitable service line. Plumb greenlights outbound strictly for high-margin pods with verified open capacity.',
    proofLabel: 'Outbound Policy Gate',
    proofValue: 'CRO Open · Launch Paused',
    detailLine: 'E-com CRO ($155/hr, 62% load) unlocks curated signal-based drafts; B2B Launch (104% load) stays locked.',
    highlights: [
      { label: 'E-com CRO Pod', value: 'GREENLIT · 42 hrs/wk open', tone: 'green' },
      { label: 'B2B Launch Pod', value: 'PAUSED · 104% utilized', tone: 'red' },
      { label: 'Impact (+1 CRO)', value: '$64,400/mo · 27.7% net', tone: 'green' },
    ],
    targetRoute: 'growth-gate',
    ctaLabel: 'Open Growth Gate',
  },
  {
    id: 'mobile',
    index: '05 / 05',
    duration: '1:12 – 1:30',
    title: 'Mobile WhatsApp Founder Approvals',
    summary:
      'Run commercial guardrails from your pocket. Review verbatim SOW proof, approve a drafted change order, or log goodwill with one tap inside WhatsApp.',
    proofLabel: 'Flat Overlay Plan',
    proofValue: '$299/mo · $0 contractor seats',
    detailLine: 'Zero dashboard babysitting. Every client message stays strictly draft-only until you tap approve.',
    highlights: [
      { label: 'Team Seats', value: 'Unlimited ($0 extra contractors)' },
      { label: 'Connectors', value: 'WhatsApp, Gmail, Slack, Drive, Figma, GitHub' },
      { label: 'Payback', value: '1 caught $1,500 ask covers 5 months', tone: 'green' },
    ],
    targetRoute: 'mobile-wa',
    ctaLabel: 'Preview Mobile WA Card',
  },
];

interface WalkthroughModalProps {
  open: boolean;
  onClose: () => void;
  onOpenRoute: (route: RouteId) => void;
}

export const WalkthroughModal: React.FC<WalkthroughModalProps> = ({
  open,
  onClose,
  onOpenRoute,
}) => {
  const [step, setStep] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  useEffect(() => {
    if (!open) {
      setAutoPlay(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setStep((s) => Math.min(CHAPTERS.length - 1, s + 1));
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !autoPlay) return;
    const timer = window.setInterval(() => {
      setStep((s) => {
        if (s >= CHAPTERS.length - 1) {
          setAutoPlay(false);
          return s;
        }
        return s + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [open, autoPlay]);

  if (!open) return null;

  const chapter = CHAPTERS[step];
  const progressPct = ((step + 1) / CHAPTERS.length) * 100;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#09090B]/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="90-second Plumb walkthrough"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-[24px] bg-[#131316] border border-white/10 text-[#F5F5F7] lp-stage-rim overflow-hidden flex flex-col">
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA] tabular-nums">
            <span>90-Second Walkthrough</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#F5F5F7]">{chapter.index}</span>
            <span aria-hidden="true">·</span>
            <span>{chapter.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs font-medium text-[#F5F5F7] hover:bg-white/5 transition-colors whitespace-nowrap shrink-0"
            >
              {autoPlay ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Auto-play</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close walkthrough"
              className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/5 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Hairline progress bar */}
        <div className="h-[2px] w-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full bg-[#22C55E] origin-left transition-transform duration-300 lp-settle"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>

        {/* Body */}
        <div key={chapter.id} className="p-6 sm:p-8 flex flex-col gap-6 lp-fade-in">
          <div className="flex flex-col gap-2.5">
            <h3 className="font-jakarta text-2xl sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#F5F5F7]">
              {chapter.title}
            </h3>
            <p className="text-[15px] leading-[1.55] text-[#A1A1AA] max-w-[58ch]">
              {chapter.summary}
            </p>
          </div>

          {/* Focused Proof Panel */}
          <div className="rounded-2xl bg-[#09090B] border border-white/[0.08] p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                {chapter.proofLabel}
              </span>
              <span className="font-mono text-base font-medium text-[#22C55E] tabular-nums">
                {chapter.proofValue}
              </span>
            </div>
            <p className="text-[15px] text-[#F5F5F7] leading-snug">
              {chapter.detailLine}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/[0.08]">
              {chapter.highlights.map((h) => (
                <div key={h.label} className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] text-[#71717A]">
                    {h.label}
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      h.tone === 'green'
                        ? 'text-[#22C55E]'
                        : h.tone === 'amber'
                        ? 'text-[#D97706]'
                        : h.tone === 'red'
                        ? 'text-[#EF4444]'
                        : 'text-[#F5F5F7]'
                    }`}
                  >
                    {h.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Step selector dots */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CHAPTERS.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setStep(idx);
                  setAutoPlay(false);
                }}
                className={`px-3 py-1.5 rounded-full font-mono text-[11px] whitespace-nowrap shrink-0 transition-colors border ${
                  idx === step
                    ? 'bg-white text-[#09090B] border-white font-medium'
                    : 'bg-transparent text-[#A1A1AA] border-white/10 hover:border-white/25 hover:text-[#F5F5F7]'
                }`}
              >
                0{idx + 1}. {c.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Footer controls */}
        <div className="px-6 py-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => {
                setStep((s) => Math.max(0, s - 1));
                setAutoPlay(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-xs font-medium text-[#F5F5F7] hover:bg-white/5 disabled:opacity-35 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              disabled={step === CHAPTERS.length - 1}
              onClick={() => {
                setStep((s) => Math.min(CHAPTERS.length - 1, s + 1));
                setAutoPlay(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 text-xs font-medium text-[#F5F5F7] hover:bg-white/5 disabled:opacity-35 transition-colors whitespace-nowrap"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenRoute(chapter.targetRoute);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#09090B] text-xs font-medium hover:bg-[#E5E5EA] transition-colors whitespace-nowrap"
          >
            <span>{chapter.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
