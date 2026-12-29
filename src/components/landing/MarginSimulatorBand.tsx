import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface SimStep {
  id: number;
  tabLabel: string;
  title: string;
  subtitle: string;
  revenue: number;
  laborCost: number;
  overhead: number;
  netProfit: number;
  netMarginPct: number;
  deltaLabel: string;
  barPct: number;
  podLoad: string;
}

const STEPS: SimStep[] = [
  {
    id: 0,
    tabLabel: 'Step 1: Baseline',
    title: 'Silent bleed hides thin margins.',
    subtitle: '5 active clients, 578 reconstructed hrs at $55/hr loaded cost, $11,600 fixed overhead.',
    revenue: 49000,
    laborCost: 31790,
    overhead: 11600,
    netProfit: 5610,
    netMarginPct: 11.4,
    deltaLabel: 'Starting baseline',
    barPct: 33,
    podLoad: '77% agency load',
  },
  {
    id: 1,
    tabLabel: 'Step 2: Recover Scope',
    title: 'Two approved change orders double profit.',
    subtitle: 'Approving Kestrel Labs (+$4,800) and Brampton Home (+$1,600) adds zero extra delivery hours.',
    revenue: 55400,
    laborCost: 31790,
    overhead: 11600,
    netProfit: 12010,
    netMarginPct: 21.7,
    deltaLabel: '+$6,400 pure margin recovered',
    barPct: 68,
    podLoad: '77% agency load',
  },
  {
    id: 2,
    tabLabel: 'Step 3: Greenlight CRO',
    title: 'Growth gated to your best pod.',
    subtitle: 'Adding 1 Solis-tier CRO retainer (+$9,000/mo, 58 hrs @ $155/hr) scales profit cleanly.',
    revenue: 64400,
    laborCost: 34980,
    overhead: 11600,
    netProfit: 17820,
    netMarginPct: 27.7,
    deltaLabel: '+16.3 pts vs. baseline',
    barPct: 92,
    podLoad: '85% agency load',
  },
];

interface MarginSimulatorBandProps {
  onLaunchDemo: () => void;
}

export const MarginSimulatorBand: React.FC<MarginSimulatorBandProps> = ({
  onLaunchDemo,
}) => {
  const [stepIdx, setStepIdx] = useState(1);
  const current = STEPS[stepIdx];

  return (
    <section
      id="roi"
      data-band="dark"
      className="bg-[#09090B] text-[#F5F5F7] py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="max-w-[1120px] mx-auto flex flex-col items-center gap-12">
        {/* Heading */}
        <div className="text-center flex flex-col items-center gap-4 max-w-3xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#A1A1AA]">
            Interactive Margin Model
          </span>
          <h2 className="lp-section-h2 text-[#F5F5F7]">
            Watch what happens to an 11.4% agency.
          </h2>
        </div>

        {/* 3-Step Segmented Switch + Range Control */}
        <div className="w-full max-w-2xl flex flex-col items-center gap-4">
          <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-[#131316] border border-white/[0.09]">
            {STEPS.map((s) => {
              const active = stepIdx === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStepIdx(s.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#09090B]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  }`}
                >
                  {s.tabLabel}
                </button>
              );
            })}
          </div>
          <input
            type="range"
            min={0}
            max={2}
            step={1}
            value={stepIdx}
            onChange={(e) => setStepIdx(parseInt(e.target.value, 10))}
            aria-label="Margin transformation step"
            className="w-full max-w-sm accent-[#22C55E] cursor-pointer"
          />
        </div>

        {/* Large Matte Readout Stage */}
        <div className="w-full rounded-[28px] bg-[#131316] border border-white/[0.09] lp-stage-rim p-7 sm:p-10 lg:p-12 flex flex-col gap-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 items-end">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Monthly Revenue
              </span>
              <span className="lp-stat-num text-[#F5F5F7]">
                ${current.revenue.toLocaleString()}
                <span className="text-lg text-[#71717A] font-normal">/mo</span>
              </span>
              <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                {stepIdx === 0
                  ? 'Baseline retainers'
                  : stepIdx === 1
                  ? '+$6,400 approved COs'
                  : '+$6,400 COs + $9,000 CRO'}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Net Profit
              </span>
              <span className="lp-stat-num text-[#F5F5F7]">
                ${current.netProfit.toLocaleString()}
                <span className="text-lg text-[#71717A] font-normal">/mo</span>
              </span>
              <span className="font-mono text-xs text-[#A1A1AA] tabular-nums">
                Labor ${current.laborCost.toLocaleString()} · Overhead $
                {current.overhead.toLocaleString()}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                Net Margin
              </span>
              <span
                className={`lp-stat-num transition-colors duration-200 ${
                  stepIdx === 0 ? 'text-[#F5F5F7]' : 'text-[#22C55E]'
                }`}
              >
                {current.netMarginPct.toFixed(1)}%
              </span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  stepIdx === 0 ? 'text-[#A1A1AA]' : 'text-[#22C55E]'
                }`}
              >
                {current.deltaLabel}
              </span>
            </div>
          </div>

          {/* Crisp restrained emerald bar */}
          <div className="flex flex-col gap-3">
            <div className="h-3 w-full rounded-full bg-white/[0.06] overflow-hidden">
              <div
                className={`h-full rounded-full origin-left transition-transform duration-500 lp-settle ${
                  stepIdx === 0 ? 'bg-white/40' : 'bg-[#22C55E]'
                }`}
                style={{ transform: `scaleX(${current.barPct / 100})` }}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#71717A] tabular-nums">
              <span>11.4% Baseline</span>
              <span>21.7% Recover Scope</span>
              <span>27.7% Greenlight CRO · {current.podLoad}</span>
            </div>
          </div>

          {/* Editorial takeaway + CTA */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-xl">
              <p className="font-jakarta text-lg font-semibold text-[#F5F5F7]">
                {current.title}
              </p>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {current.subtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onLaunchDemo}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white text-[#09090B] text-sm font-medium hover:bg-[#E5E5EA] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Run live in demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-[#71717A] max-w-2xl">
          Modeled on Northstar Creative (9 staff, $55/hr loaded delivery cost, $11,600 fixed overhead). Interactive inside the live demo.
        </p>
      </div>
    </section>
  );
};
