import React, { useState } from 'react';
import { Check, FileText, RotateCcw } from 'lucide-react';

export const HeroScopeStage: React.FC = () => {
  const [mode, setMode] = useState<'before' | 'with'>('with');
  const [approved, setApproved] = useState(false);

  const handleModeSwitch = (next: 'before' | 'with') => {
    setMode(next);
    if (next === 'before') {
      setApproved(false);
    }
  };

  return (
    <div className="w-full max-w-[1080px] mx-auto px-4 sm:px-6 mt-14 sm:mt-16">
      <div className="rounded-[24px] bg-[#131316] border border-white/10 lp-stage-rim overflow-hidden text-left">
        {/* Stage Header Bar */}
        <div className="px-5 sm:px-7 py-4 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 p-1 rounded-full bg-[#09090B] border border-white/[0.08]">
            <button
              type="button"
              onClick={() => handleModeSwitch('before')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'before'
                  ? 'bg-white text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              Before Plumb
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('with')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                mode === 'with'
                  ? 'bg-white text-[#09090B]'
                  : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              With Plumb
            </button>
          </div>

          {/* Live Corner KPI */}
          <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
            <span className="text-[#71717A] uppercase tracking-[0.06em] text-[11px]">
              Net Margin
            </span>
            {mode === 'before' ? (
              <span className="text-[#EF4444] font-medium">11.4% (unbilled bleed)</span>
            ) : approved ? (
              <span className="text-[#22C55E] font-medium">11.4% → 16.3% locked</span>
            ) : (
              <span className="text-[#F5F5F7]">
                11.4% <span className="text-[#71717A]">→</span>{' '}
                <span className="text-[#22C55E] font-medium">16.3% projected</span>
              </span>
            )}
          </div>
        </div>

        {/* Stage Body */}
        <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Incoming Client Ask */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              <span>Gmail · Incoming Client Thread</span>
              <span className="tabular-nums">Today · 09:42</span>
            </div>

            <div className="rounded-2xl bg-[#09090B] border border-white/[0.08] p-5 sm:p-6 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#F5F5F7]">
                  Maya Chen · Kestrel Labs
                </span>
                <span className="font-mono text-[11px] text-[#71717A]">
                  VP Marketing
                </span>
              </div>
              <p className="text-[15px] leading-[1.6] text-[#A1A1AA]">
                Quick favor ahead of the investor deck review next week—
                <span
                  className={`transition-colors duration-200 rounded px-1 py-0.5 ${
                    mode === 'with'
                      ? approved
                        ? 'bg-[#22C55E]/15 text-[#F5F5F7]'
                        : 'bg-[#DC2626]/18 text-[#F5F5F7]'
                      : 'text-[#F5F5F7]'
                  }`}
                >
                  “Could we whip up an extra microsite page before Tuesday?”
                </span>{' '}
                Let me know if you can slot that in!
              </p>
              <div className="pt-2 border-t border-white/[0.06] font-mono text-[11px] text-[#71717A]">
                {mode === 'before'
                  ? 'Typical outcome: designer spends 16 hrs silently · $0 invoiced'
                  : 'Plumb intercepted before delivery began · Zero Slack noise'}
              </div>
            </div>
          </div>

          {/* Right: Matched SOW Clause & Draft Action */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
              <span>
                {mode === 'before' ? 'No Automated Check' : 'Matched Signed SOW Clause'}
              </span>
              <span className="tabular-nums">
                {mode === 'before' ? 'Manual Risk' : 'Draft-Only Guardrail'}
              </span>
            </div>

            {mode === 'before' ? (
              <div className="rounded-2xl bg-[#09090B]/70 border border-white/[0.07] p-5 sm:p-6 flex flex-col justify-between gap-6 min-h-[196px]">
                <div className="flex flex-col gap-2">
                  <p className="font-jakarta text-lg font-semibold text-[#F5F5F7]">
                    $2,400 donated to goodwill.
                  </p>
                  <p className="text-sm leading-relaxed text-[#A1A1AA]">
                    Without comparing the email to page 6 of the signed PDF, the request slips into the sprint as a “quick favor”—dropping Kestrel Labs&apos; effective rate below cost.
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.06] font-mono text-xs tabular-nums">
                  <span className="text-[#EF4444]">-$2,400 unbilled scope</span>
                  <button
                    type="button"
                    onClick={() => handleModeSwitch('with')}
                    className="text-[#F5F5F7] underline underline-offset-4 hover:text-[#22C55E] transition-colors"
                  >
                    See with Plumb
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#09090B] border border-white/[0.1] p-5 sm:p-6 flex flex-col gap-4 lp-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F5F5F7]">
                    <FileText className="w-3.5 h-3.5 text-[#A1A1AA]" aria-hidden="true" />
                    Kestrel_Launch_SOW.pdf · §4.2 · Page 6
                  </span>
                  <span
                    className={`font-mono text-xs font-medium tabular-nums ${
                      approved ? 'text-[#22C55E]' : 'text-[#F5F5F7]'
                    }`}
                  >
                    {approved ? '+$2,400 Quote Approved' : '+$2,400 Change Order Drafted'}
                  </span>
                </div>

                <p className="text-[13.5px] leading-relaxed text-[#A1A1AA] bg-[#131316] border border-white/[0.06] rounded-xl px-4 py-3">
                  “Monthly retainer includes up to 1 core landing template and 2 revision rounds. Additional microsite pages are billed at $150/hr via written change order.”
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-[11px] text-[#71717A] tabular-nums">
                    16 hrs × $150/hr · Net margin 11.4% → 16.3%
                  </span>

                  {approved ? (
                    <div className="inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30 text-xs font-medium whitespace-nowrap">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Approved &amp; Queued
                      </span>
                      <button
                        type="button"
                        onClick={() => setApproved(false)}
                        aria-label="Reset hero preview"
                        className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-[#A1A1AA] hover:text-[#F5F5F7] hover:bg-white/5 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setApproved(true)}
                      className="px-5 py-2.5 rounded-full bg-white text-[#09090B] text-xs font-medium hover:bg-[#E5E5EA] transition-colors whitespace-nowrap"
                    >
                      Approve &amp; Send
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
