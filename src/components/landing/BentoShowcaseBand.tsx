import React, { useState } from 'react';
import { Check, FileText, Lock, RotateCcw } from 'lucide-react';

type WaActionState = 'idle' | 'approved' | 'goodwill' | 'clause';

export const BentoShowcaseBand: React.FC = () => {
  const [waState, setWaState] = useState<WaActionState>('idle');

  return (
    <section
      id="how-it-works"
      data-band="light"
      className="bg-[#F5F5F7] text-[#0A0A0B] py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-[1160px] mx-auto flex flex-col gap-12 sm:gap-14">
        <div className="flex flex-col gap-3 max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
            How It Works
          </span>
          <h2 className="lp-section-h2 text-[#0A0A0B]">
            Five leaks. One calm overlay.
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.55] tracking-[-0.01em] text-[#52525B] max-w-[54ch]">
            <strong className="font-semibold text-[#0A0A0B]">Zero migration.</strong>{' '}
            Plumb reads signals already flowing across your client channels, signed PDFs, and design tools.
          </p>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Row 1 — 7-col: Real-Time Scope Firewall */}
          <article className="lg:col-span-7 rounded-[28px] bg-white border border-black/[0.07] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-2.5 max-w-lg">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                01 · Scope-Creep Firewall
              </span>
              <h3 className="font-jakarta text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0A0A0B]">
                Real-Time Scope Firewall
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#52525B]">
                Matches live WhatsApp and Gmail asks against verbatim clauses from the signed SOW PDF before delivery begins.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-5 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#71717A]">
                <span>WhatsApp · Brampton Home</span>
                <span className="tabular-nums">11:14 AM</span>
              </div>
              <p className="text-[14.5px] leading-relaxed text-[#52525B]">
                Hey team—quick tweak before Friday:
                <span className="mx-1 px-1.5 py-0.5 rounded bg-[#DC2626]/10 text-[#0A0A0B] font-medium">
                  “can you also cut 2 extra vertical promo videos for Meta?”
                </span>
              </p>
              <div className="pt-3 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-black/[0.08] font-mono text-[11px] text-[#0A0A0B]">
                  <FileText className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
                  Brampton_SOW.pdf · §3.1 · p.4
                </span>
                <span className="font-mono text-xs font-medium text-[#15803D] tabular-nums">
                  $1,600 Change Order Drafted
                </span>
              </div>
            </div>
          </article>

          {/* Row 1 — 5-col: Passive BS Detection */}
          <article className="lg:col-span-5 rounded-[28px] bg-white border border-black/[0.07] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                02 · Delivery Audit
              </span>
              <h3 className="font-jakarta text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0A0A0B]">
                Passive BS Detection
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#52525B]">
                Only pings your team when claimed progress contradicts real design, doc, or commit activity.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/[0.06]">
                <span className="font-mono text-[11px] text-[#71717A]">Claimed</span>
                <span className="font-mono text-xs text-[#0A0A0B] font-medium tabular-nums">
                  In Review (80%)
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-black/[0.06]">
                <span className="font-mono text-[11px] text-[#71717A]">Figma Artifact</span>
                <span className="font-mono text-xs text-[#D97706] font-medium tabular-nums">
                  0 edits · 72h silent
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <span className="font-mono text-[11px] text-[#71717A]">Action</span>
                <span className="font-mono text-xs text-[#0A0A0B]">
                  Targeted Slack DM queued
                </span>
              </div>
            </div>
          </article>

          {/* Row 2 — 5-col: Blunt Profit Guru Memo */}
          <article className="lg:col-span-5 rounded-[28px] bg-white border border-black/[0.07] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-2.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                03 · Profit Guru
              </span>
              <h3 className="font-jakarta text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0A0A0B]">
                Blunt Profit Guru Memo
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#52525B]">
                Reconstructs effective hourly rates from passive signals—zero manual timers or Friday nag emails.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-5 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums">
                  <span className="text-[#0A0A0B] font-medium">Kestrel Labs</span>
                  <span className="text-[#DC2626]">$53/hr (-4.8%)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/[0.07] overflow-hidden">
                  <div className="h-full w-[34%] rounded-full bg-[#DC2626]" />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-baseline justify-between gap-2 font-mono text-xs tabular-nums">
                  <span className="text-[#0A0A0B] font-medium">Solis Roasters</span>
                  <span className="text-[#15803D]">$155/hr (64.6%)</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-black/[0.07] overflow-hidden">
                  <div className="h-full w-[94%] rounded-full bg-[#15803D]" />
                </div>
              </div>

              <div className="pt-2 border-t border-black/[0.06] font-mono text-[11px] text-[#71717A] tabular-nums">
                Target agency rate: $130/hr · Cost floor: $55/hr
              </div>
            </div>
          </article>

          {/* Row 2 — 7-col: Capacity- & Margin-Gated Outreach */}
          <article className="lg:col-span-7 rounded-[28px] bg-white border border-black/[0.07] p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-2.5 max-w-lg">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                04 · Growth Gate
              </span>
              <h3 className="font-jakarta text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0A0A0B]">
                Capacity- &amp; Margin-Gated Outreach
              </h3>
              <p className="text-[15px] leading-[1.55] text-[#52525B]">
                Blocks outbound for overloaded or underpriced pods. Only greenlights drafts where margin and capacity pass your floor.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F0FDF4] border border-[#15803D]/20 p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#15803D] font-medium">
                    Greenlit
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#15803D]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-jakarta text-base font-semibold text-[#0A0A0B]">
                    E-com CRO
                  </p>
                  <p className="font-mono text-xs text-[#15803D] tabular-nums mt-1">
                    $155/hr · 42 hrs/wk open
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F5F5F7] border border-black/[0.07] p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#DC2626] font-medium">
                    Paused
                  </span>
                  <Lock className="w-3.5 h-3.5 text-[#71717A]" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-jakarta text-base font-semibold text-[#52525B]">
                    B2B Launch
                  </p>
                  <p className="font-mono text-xs text-[#DC2626] tabular-nums mt-1">
                    $53/hr · 104% utilized
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* Row 3 — 12-col Full-Width Split: Mobile WhatsApp Founder Approvals */}
          <article className="lg:col-span-12 rounded-[28px] bg-white border border-black/[0.07] p-8 sm:p-10 lg:p-12 pb-0 lg:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end overflow-hidden">
            <div className="lg:col-span-6 flex flex-col gap-4 pb-2 lg:pb-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                05 · Mobile Native
              </span>
              <h3 className="font-jakarta text-[28px] sm:text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] text-[#0A0A0B] text-balance">
                Mobile WhatsApp Founder Approvals
              </h3>
              <p className="text-[16px] leading-[1.55] text-[#52525B] max-w-[46ch]">
                <strong className="font-semibold text-[#0A0A0B]">No dashboard babysitting.</strong>{' '}
                Approve drafted change orders, inspect verbatim SOW clauses, or log goodwill in one tap directly inside WhatsApp.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-2 font-mono text-xs text-[#71717A]">
                <span>$299/mo flat</span>
                <span aria-hidden="true">·</span>
                <span>Unlimited contractors</span>
                <span aria-hidden="true">·</span>
                <span>Draft-only guardrails</span>
              </div>
            </div>

            {/* Cropped clean phone top-frame */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[340px] rounded-t-[32px] bg-[#0A0A0B] p-3 pb-0 border border-b-0 border-black/10">
                <div className="rounded-t-[24px] bg-[#EFEAE2] p-4 pb-6 flex flex-col gap-3">
                  {/* Minimal Phone Header */}
                  <div className="flex items-center justify-between px-1 pb-2 border-b border-black/[0.08]">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#0A0A0B] text-white font-jakarta text-[11px] font-semibold flex items-center justify-center">
                        P
                      </span>
                      <span className="text-xs font-semibold text-[#0A0A0B]">
                        Plumb Business
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-[#52525B] tabular-nums">
                      09:44
                    </span>
                  </div>

                  {/* Business Message Bubble */}
                  <div className="rounded-2xl rounded-tl-sm bg-white p-3.5 border border-black/[0.06] flex flex-col gap-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0A0A0B]">
                        Kestrel Labs · Scope Flag
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#DC2626] tabular-nums">
                        $2,400
                      </span>
                    </div>
                    <p className="text-[12.5px] leading-snug text-[#52525B]">
                      Maya requested an extra microsite page before Tuesday. Outside SOW §4.2 (page 6).
                    </p>

                    {waState === 'clause' && (
                      <p className="mt-1 p-2.5 rounded-xl bg-[#F5F5F7] border border-black/[0.06] font-mono text-[11px] leading-relaxed text-[#0A0A0B]">
                        §4.2: “Additional microsite pages billed at $150/hr via written change order.”
                      </p>
                    )}

                    {waState === 'approved' && (
                      <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[#15803D]">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>$2,400 change order queued for send.</span>
                      </div>
                    )}

                    {waState === 'goodwill' && (
                      <div className="mt-1 text-xs font-medium text-[#D97706]">
                        Logged $2,400 to 90-day goodwill ledger.
                      </div>
                    )}
                  </div>

                  {/* Stacked Interactive Buttons */}
                  {waState === 'approved' || waState === 'goodwill' ? (
                    <button
                      type="button"
                      onClick={() => setWaState('idle')}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-white border border-black/[0.08] text-xs font-medium text-[#0A0A0B] hover:bg-[#F5F5F7] transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reset Approval Preview</span>
                    </button>
                  ) : (
                    <div className="flex flex-col gap-1.5">
                      <button
                        type="button"
                        onClick={() => setWaState('approved')}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#0A0A0B] text-white text-xs font-medium hover:bg-[#1F1F23] transition-colors"
                      >
                        Approve $2,400 Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => setWaState('goodwill')}
                        className="w-full py-2.5 px-4 rounded-xl bg-white border border-black/[0.08] text-[#0A0A0B] text-xs font-medium hover:bg-[#F5F5F7] transition-colors"
                      >
                        Absorb as Goodwill
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setWaState((prev) => (prev === 'clause' ? 'idle' : 'clause'))
                        }
                        className="w-full py-2.5 px-4 rounded-xl bg-white border border-black/[0.08] text-[#52525B] text-xs font-medium hover:text-[#0A0A0B] transition-colors"
                      >
                        {waState === 'clause' ? 'Hide SOW Clause' : 'Show SOW Clause'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
