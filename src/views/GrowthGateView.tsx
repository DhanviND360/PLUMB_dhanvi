import React, { useState } from 'react';
import { ArrowRight, Loader2, Lock, RefreshCw, X } from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';
import { calcGrowthProjection } from '../lib/metrics';
import { Prospect } from '../types/plumb';

export const GrowthGateView: React.FC = () => {
  const {
    state,
    metrics,
    isBusy,
    setCroRetainerSlider,
    toggleQueueProspect,
    regenerateProspectDraft,
    updateProspectEmail,
  } = usePlumb();

  const [previewProspect, setPreviewProspect] = useState<Prospect | null>(null);
  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');

  const n = state.croRetainerSlider;
  // Base projection directly reflects live approved revenue + n new Solis-tier CRO retainers
  const projection = calcGrowthProjection(
    metrics.baselineMonthlyRevenue,
    metrics.baselineDeliveryHours,
    n
  );
  // Also compute full recovery projection if pending change orders are approved + n retainers
  const fullRecoveryProjection = calcGrowthProjection(
    metrics.baselineMonthlyRevenue + metrics.totalUnbilledCreepFlagged,
    metrics.baselineDeliveryHours,
    n
  );

  const openDraftModal = (p: Prospect) => {
    setPreviewProspect(p);
    setDraftSubject(p.emailSubject);
    setDraftBody(p.emailBody);
  };

  const handleSaveDraft = () => {
    if (!previewProspect) return;
    updateProspectEmail(previewProspect.id, draftSubject, draftBody);
    setPreviewProspect(null);
  };

  const greenlitCount = state.prospects.filter((p) =>
    p.pod === 'cro' ? metrics.croGateOpen : metrics.launchGateOpen
  ).length;
  const blockedCount = state.prospects.length - greenlitCount;

  return (
    <main className="flex-1 p-4 sm:p-6 flex flex-col gap-6 max-w-[1200px] w-full mx-auto">
      {/* Top Split Gate Banner */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <article
          className={`rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-3 h-full border ${
            metrics.croGateOpen
              ? 'bg-healthy-bg border-healthy-border'
              : 'bg-bleeding-bg border-bleeding-border'
          }`}
        >
          <div className="flex flex-col gap-1">
            <span
              className={`font-mono text-mono-xs tracking-wider uppercase ${
                metrics.croGateOpen ? 'text-healthy' : 'text-bleeding'
              }`}
            >
              OUTBOUND GATE: {metrics.croGateOpen ? 'GREENLIT' : 'PAUSED'}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              E-com CRO &amp; Email
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-mono-sm text-on-surface tabular-nums">
            <span>$155/hr effective rate</span>
            <span className="text-muted">·</span>
            <span>62% utilization · 42 hrs/wk open Jan 18</span>
          </div>
          <p
            className={`font-mono text-mono-xs ${
              metrics.croGateOpen ? 'text-healthy' : 'text-bleeding'
            }`}
          >
            {metrics.croGateReason}
          </p>
        </article>

        <article
          className={`rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-3 h-full border ${
            metrics.launchGateOpen
              ? 'bg-healthy-bg border-healthy-border'
              : 'bg-bleeding-bg border-bleeding-border'
          }`}
        >
          <div className="flex flex-col gap-1">
            <span
              className={`font-mono text-mono-xs tracking-wider uppercase ${
                metrics.launchGateOpen ? 'text-healthy' : 'text-bleeding'
              }`}
            >
              OUTBOUND GATE: {metrics.launchGateOpen ? 'GREENLIT' : 'PAUSED'}
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              B2B SaaS Launch Retainers
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-mono-sm text-on-surface tabular-nums">
            <span>$53/hr effective rate</span>
            <span className="text-muted">·</span>
            <span>104% pod utilization</span>
          </div>
          <p
            className={`font-mono text-mono-xs ${
              metrics.launchGateOpen ? 'text-healthy' : 'text-bleeding'
            }`}
          >
            {metrics.launchGateReason}
          </p>
        </article>
      </section>

      {/* Interactive Revenue & Margin Simulator Strip */}
      <section className="bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 flex-1 max-w-md">
          <div className="flex items-center justify-between">
            <label
              htmlFor="retainer-slider"
              className="font-title text-title-sm text-on-surface"
            >
              New CRO Retainers
            </label>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              {n} {n === 1 ? 'retainer' : 'retainers'}
            </span>
          </div>
          <input
            id="retainer-slider"
            type="range"
            min={0}
            max={3}
            step={1}
            value={n}
            onChange={(e) => setCroRetainerSlider(parseInt(e.target.value, 10))}
            className="w-full accent-primary cursor-pointer"
          />
          <div className="flex justify-between font-mono text-mono-xs text-muted tabular-nums">
            <span>0</span>
            <span>1</span>
            <span>2</span>
            <span>3</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-muted">
              Current Baseline
            </span>
            <span className="font-mono text-mono-md text-muted tabular-nums">
              ${metrics.baselineMonthlyRevenue.toLocaleString()}/mo ·{' '}
              {metrics.baselineNetMarginPct.toFixed(1)}% net margin
            </span>
            <span className="font-mono text-mono-xs text-muted tabular-nums">
              Net profit ${metrics.baselineNetProfit.toLocaleString()}/mo
            </span>
          </div>
          <ArrowRight
            className="w-4 h-4 text-healthy hidden sm:block shrink-0"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-0.5">
            <span className="font-label text-label-sm text-healthy">
              Projected With Greenlit Retainers
            </span>
            <span className="font-mono text-mono-lg text-on-surface tabular-nums">
              ${projection.projectedRevenue.toLocaleString()}/mo ·{' '}
              {projection.projectedNetMarginPct.toFixed(1)}% net margin
            </span>
            <span className="font-body text-body-sm text-muted tabular-nums">
              Net ${projection.projectedNetProfit.toLocaleString()}/mo ·{' '}
              {projection.projectedUtilizationPct}% pod load (Solis $9k @ 58 hrs)
            </span>
            {metrics.totalUnbilledCreepFlagged > 0 && n > 0 && (
              <span className="font-mono text-mono-xs text-healthy tabular-nums">
                + approved pending COs: $
                {fullRecoveryProjection.projectedRevenue.toLocaleString()}/mo ·{' '}
                {fullRecoveryProjection.projectedNetMarginPct.toFixed(1)}% net
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Prospect Approval Table */}
      <section className="bg-surface border border-border rounded-lg overflow-hidden">
        <header className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Prospect Approval Queue (Human-Approved Outbound)
            </h2>
            <p className="font-body text-body-sm text-muted">
              Signal-matched prospects gated by pod margin &amp; capacity
            </p>
          </div>
          <span className="font-mono text-mono-xs text-muted tabular-nums">
            {greenlitCount} greenlit · {blockedCount} blocked
          </span>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background">
                <th
                  scope="col"
                  className="px-4 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                >
                  Prospect
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                >
                  Buying Signal
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap"
                >
                  Est. Value
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap"
                >
                  Est. Margin
                </th>
                <th
                  scope="col"
                  className="px-3 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                >
                  Gate Status
                </th>
                <th
                  scope="col"
                  className="px-4 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap"
                >
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {state.prospects.map((p) => {
                const isGateOpen =
                  p.pod === 'cro' ? metrics.croGateOpen : metrics.launchGateOpen;
                const gateReason =
                  p.pod === 'cro'
                    ? metrics.croGateReason
                    : metrics.launchGateReason;
                const isGenerating = isBusy.outreachId === p.id;

                return (
                  <tr
                    key={p.id}
                    className={
                      !isGateOpen
                        ? 'bg-surface-inset'
                        : 'hover:bg-surface-inset transition-colors'
                    }
                  >
                    <td className="px-4 py-4 whitespace-nowrap">
                      {!isGateOpen ? (
                        <div className="flex items-start gap-1.5 text-muted">
                          <Lock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="flex flex-col">
                            <span className="font-title text-title-sm">{p.company}</span>
                            <span className="font-mono text-mono-xs text-muted">
                              {p.domain}
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col">
                          <span className="font-title text-title-sm text-on-surface">
                            {p.company}
                          </span>
                          <span className="font-mono text-mono-xs text-muted">
                            {p.domain}
                          </span>
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-4">
                      <p className="font-body text-body-sm text-on-surface leading-snug">
                        {p.buyingSignal}
                      </p>
                      <p className="font-mono text-mono-xs text-muted mt-0.5">
                        Source: {p.signalSource}
                      </p>
                    </td>
                    <td
                      className={`px-3 py-4 font-mono text-mono-sm text-right tabular-nums whitespace-nowrap ${
                        isGateOpen ? 'text-on-surface' : 'text-muted'
                      }`}
                    >
                      ${p.estValue.toLocaleString()}/mo
                    </td>
                    <td
                      className={`px-3 py-4 font-mono text-mono-sm text-right tabular-nums whitespace-nowrap ${
                        p.estMarginPct >= 0 ? 'text-healthy' : 'text-bleeding'
                      }`}
                    >
                      {p.estMarginPct}%
                    </td>
                    <td className="px-3 py-4">
                      {isGateOpen ? (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-healthy-bg text-healthy border border-healthy-border font-label text-label-sm whitespace-nowrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-healthy" />
                          GREENLIT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-bleeding-bg text-bleeding border border-bleeding-border font-mono text-mono-xs">
                          {gateReason}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right whitespace-nowrap">
                      {isGateOpen ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isGenerating}
                            onClick={() => regenerateProspectDraft(p.id)}
                            title="Regenerate signal-based outreach draft"
                            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-btn bg-surface text-muted border border-border font-label text-label-sm hover:text-on-surface hover:bg-surface-inset disabled:opacity-50 transition-colors"
                          >
                            {isGenerating ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                            ) : (
                              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                            )}
                            {isGenerating ? 'Drafting' : 'Refresh Draft'}
                          </button>
                          <button
                            type="button"
                            onClick={() => openDraftModal(p)}
                            className="px-3 py-1.5 rounded-btn bg-surface text-on-surface border border-border font-label text-label-sm hover:bg-surface-inset transition-colors"
                          >
                            Preview Email Draft
                          </button>
                          <button
                            type="button"
                            disabled={p.queued}
                            onClick={() => toggleQueueProspect(p.id)}
                            className="px-3 py-1.5 rounded-btn bg-primary text-on-primary font-label text-label-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
                          >
                            {p.queued ? 'Queued' : 'Approve & Queue'}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled
                          className="px-3 py-1.5 rounded-btn bg-primary text-on-primary font-label text-label-sm opacity-40"
                        >
                          Locked
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Email Draft Preview Modal */}
      {previewProspect && (
        <div
          className="fixed inset-0 z-50 bg-on-background/35 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewProspect(null);
          }}
        >
          <div className="bg-surface border border-border rounded-lg w-full max-w-lg p-6 flex flex-col gap-4 shadow-lg">
            <div className="flex items-start justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Outbound Draft · {previewProspect.company}
                </h3>
                <p className="font-mono text-mono-xs text-muted mt-0.5">
                  To: {previewProspect.contactName} &lt;{previewProspect.contactEmail}&gt;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProspect(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-btn border border-border flex items-center justify-center text-muted hover:text-on-surface hover:bg-surface-inset"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-muted">Subject</span>
              <input
                type="text"
                value={draftSubject}
                onChange={(e) => setDraftSubject(e.target.value)}
                className="rounded-btn border border-border bg-background px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-muted">
                Email Body (Draft-Only)
              </span>
              <textarea
                rows={8}
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                className="rounded-btn border border-border bg-background p-3 font-body text-body-sm text-on-surface leading-relaxed focus:border-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="px-3.5 py-2 rounded-btn border border-border font-label text-label-md text-on-surface hover:bg-surface-inset"
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => {
                  updateProspectEmail(previewProspect.id, draftSubject, draftBody);
                  toggleQueueProspect(previewProspect.id);
                  setPreviewProspect(null);
                }}
                className="px-4 py-2 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90"
              >
                Approve &amp; Queue
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
