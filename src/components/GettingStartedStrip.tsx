import React from 'react';
import { Check, X } from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';

export const GettingStartedStrip: React.FC = () => {
  const {
    state,
    setRoute,
    openSimulateModal,
    dismissChecklist,
    reopenOnboarding,
  } = usePlumb();

  const { checklistDismissed, completedSteps } = state.onboarding;
  if (checklistDismissed) return null;

  const steps = [
    {
      id: 'setup',
      label: 'Agency setup',
      done: completedSteps.setup,
      onClick: () => reopenOnboarding(),
    },
    {
      id: 'review',
      label: 'Review 1 flagged ask',
      done: completedSteps.reviewedScope,
      onClick: () => setRoute('scope-firewall'),
    },
    {
      id: 'simulate',
      label: 'Simulate a client ask',
      done: completedSteps.simulatedAsk,
      onClick: () => openSimulateModal('WhatsApp'),
    },
    {
      id: 'profit',
      label: 'View profit summary',
      done: completedSteps.viewedProfit,
      onClick: () => setRoute('profit-guru'),
    },
  ];

  const doneCount = steps.filter((s) => s.done).length;
  const allDone = doneCount === steps.length;
  const progressPct = Math.round((doneCount / steps.length) * 100);

  return (
    <div
      role="region"
      aria-label="Getting started progress"
      className={`shrink-0 mx-4 mt-3 px-3.5 py-2 rounded-[14px] border flex items-center justify-between gap-3 overflow-x-auto ${
        allDone
          ? 'bg-[#F0FDF4] border-[#15803D]/20 text-[#15803D]'
          : 'bg-white border-black/[0.06] text-[#0A0A0B] shadow-[0_1px_2px_rgba(0,0,0,0.02)]'
      }`}
    >
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-jakarta text-[12.5px] font-semibold whitespace-nowrap">
            {allDone ? 'All set — Plumb is protecting your margin' : 'Setup progress'}
          </span>
          <span className="font-mono text-[11px] font-medium tabular-nums text-[#52525B]">
            {doneCount}/{steps.length}
          </span>
        </div>

        <div className="hidden sm:block w-16 h-1.5 rounded-full bg-black/[0.07] overflow-hidden shrink-0">
          <div
            className="h-full bg-[#15803D] origin-left transition-transform duration-300"
            style={{ transform: `scaleX(${progressPct / 100})` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={s.onClick}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              s.done
                ? 'bg-[#F0FDF4] text-[#15803D]'
                : 'bg-[#F2F2F5] text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#E5E5EA]'
            }`}
          >
            {s.done ? (
              <Check className="w-3 h-3 shrink-0" aria-hidden="true" />
            ) : (
              <span
                className="w-1.5 h-1.5 rounded-full bg-black/25 shrink-0"
                aria-hidden="true"
              />
            )}
            <span>{s.label}</span>
          </button>
        ))}

        <button
          type="button"
          onClick={dismissChecklist}
          aria-label="Dismiss setup progress bar"
          className="ml-1 p-1 rounded-full text-[#8E8E93] hover:text-[#0A0A0B] hover:bg-black/[0.05] transition-colors shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
