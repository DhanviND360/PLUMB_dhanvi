import React from 'react';
import { ArrowRight, ArrowUp, Loader2, RefreshCw } from 'lucide-react';
import { getClientEconomics, usePlumb } from '../store/PlumbContext';

export const FounderBriefView: React.FC = () => {
  const {
    state,
    metrics,
    isBusy,
    refreshBrief,
    approveAndSendScope,
    navigateToScope,
    navigateToAudit,
    navigateToClient,
    navigatePath,
    setRoute,
  } = usePlumb();

  const pendingOutOfScope = state.scopeMessages.filter(
    (m) => m.classification === 'OUT_OF_SCOPE' && m.status === 'pending'
  );
  const meridianDeliverable = state.deliverables.find((d) => d.id === 'deliv-1');
  const queueCount =
    pendingOutOfScope.slice(0, 3).length +
    (meridianDeliverable && !meridianDeliverable.dmSent ? 1 : 0) +
    1;

  const memo = state.guruMemo;

  return (
    <main className="flex-1 p-4 sm:p-6 flex flex-col gap-6 max-w-[1200px] w-full mx-auto">
      {/* Profit Guru 5-Line Executive Memo Card */}
      <section className="bg-surface border border-border rounded-lg overflow-hidden flex">
        <div className="w-1 bg-primary shrink-0" aria-hidden="true" />
        <div className="flex-1 p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-mono-xs text-muted tracking-wider uppercase">
                PROFIT GURU · DAILY BRIEF · {memo.generatedAt}
              </span>
              <span className="font-mono text-mono-xs text-muted">
                · {memo.aiSource === 'live' ? 'Gemini Live' : 'Local Engine'}
              </span>
            </div>
            <button
              type="button"
              disabled={isBusy.brief}
              onClick={refreshBrief}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-btn bg-surface text-muted border border-border font-label text-label-sm hover:text-on-surface hover:bg-surface-inset disabled:opacity-60 transition-colors duration-100"
            >
              {isBusy.brief ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isBusy.brief ? 'Generating...' : 'Regenerate Brief'}</span>
            </button>
          </div>

          <p className="font-headline text-headline-md text-on-surface leading-snug">
            {memo.headline}
          </p>

          <ul className="flex flex-col gap-2.5">
            {memo.bullets.map((b, idx) => {
              const badgeStyle =
                b.severity === 'critical'
                  ? 'bg-bleeding-bg text-bleeding border-bleeding-border'
                  : b.severity === 'warning'
                  ? 'bg-watch-bg text-watch border-watch-border'
                  : 'bg-healthy-bg text-healthy border-healthy-border';
              const badgeLabel =
                b.severity === 'critical'
                  ? 'CRITICAL'
                  : b.severity === 'warning'
                  ? 'WATCH'
                  : 'OPPORTUNITY';

              return (
                <li
                  key={`${idx}-${b.severity}`}
                  className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 min-w-0">
                    <span
                      className={`inline-flex items-center self-start px-2 py-0.5 rounded-sm border font-mono text-mono-xs shrink-0 mt-0.5 ${badgeStyle}`}
                    >
                      [{badgeLabel}]
                    </span>
                    <p className="font-body text-body-sm text-on-surface leading-relaxed">
                      {b.text}
                    </p>
                  </div>
                  {b.actionLabel && (
                    <button
                      type="button"
                      onClick={() => navigatePath(b.targetRoute)}
                      className="inline-flex items-center gap-1 font-label text-label-sm text-muted hover:text-on-surface whitespace-nowrap shrink-0 self-start sm:mt-0.5"
                    >
                      <span>{b.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* KPI Strip (4 Equal Cards) */}
      <section
        aria-label="Key metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
      >
        <article className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-2 h-full">
          <h2 className="font-label text-label-md text-muted">Net Margin (Live)</h2>
          <div className="flex flex-col gap-1">
            <p className="font-mono text-mono-lg text-on-surface tabular-nums">
              {metrics.baselineNetMarginPct.toFixed(1)}%
              {metrics.totalUnbilledCreepFlagged > 0 && (
                <span className="text-muted text-mono-md font-normal">
                  {' '}
                  → {metrics.projectedNetMarginPct.toFixed(1)}%
                </span>
              )}
            </p>
            <p className="font-body text-body-sm text-healthy flex items-center gap-1">
              <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-xs tabular-nums">
                ${metrics.baselineNetProfit.toLocaleString()} net / $
                {metrics.baselineMonthlyRevenue.toLocaleString()} rev
              </span>
            </p>
          </div>
        </article>

        <article className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-2 h-full">
          <h2 className="font-label text-label-md text-muted">
            Effective Hourly Rate
          </h2>
          <div className="flex flex-col gap-1">
            <p className="font-mono text-mono-lg text-on-surface tabular-nums">
              ${metrics.blendedEffectiveRate}/hr
            </p>
            <p className="font-mono text-mono-sm text-muted tabular-nums">
              {metrics.baselineDeliveryHours} hrs · Target $130/hr
            </p>
          </div>
        </article>

        <article className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-2 h-full">
          <h2 className="font-label text-label-md text-muted">
            Unbilled Creep Flagged
          </h2>
          <div className="flex flex-col gap-1">
            <p
              className={`font-mono text-mono-lg tabular-nums ${
                metrics.totalUnbilledCreepFlagged > 0
                  ? 'text-bleeding'
                  : 'text-healthy'
              }`}
            >
              ${metrics.totalUnbilledCreepFlagged.toLocaleString()}
            </p>
            <p className="font-mono text-mono-sm text-muted tabular-nums">
              ${(metrics.totalUnbilledCreepFlagged * 12).toLocaleString()}/yr annualized leak
            </p>
          </div>
        </article>

        <article className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-2 h-full">
          <h2 className="font-label text-label-md text-muted">
            30-Day Open Capacity
          </h2>
          <div className="flex flex-col gap-1">
            <p className="font-mono text-mono-lg text-on-surface tabular-nums">
              42 hrs/wk
            </p>
            <p className="font-body text-body-sm text-muted">
              E-com CRO pod · Launch pod 104%
            </p>
          </div>
        </article>
      </section>

      {/* Main 2-Column Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left (7 cols): Action Queue */}
        <div className="lg:col-span-7 bg-surface border border-border rounded-lg overflow-hidden">
          <header className="px-5 py-4 border-b border-border flex items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Action Queue (One-Click Approvals)
              </h2>
              <p className="font-body text-body-sm text-muted">
                Human-in-the-loop commercial &amp; delivery actions
              </p>
            </div>
            <span className="font-mono text-mono-sm text-muted tabular-nums shrink-0">
              {queueCount} pending
            </span>
          </header>

          <div className="divide-y divide-border">
            {pendingOutOfScope.length > 0 ? (
              pendingOutOfScope.slice(0, 3).map((item) => (
                <div
                  key={item.id}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-inset transition-colors duration-100"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-title text-title-sm text-on-surface">
                        {item.clientName} · Change Order Draft
                      </h3>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface text-muted border border-border font-label text-label-sm">
                        {item.channel}
                      </span>
                    </div>
                    <p className="font-mono text-mono-sm text-muted tabular-nums truncate">
                      +${item.quoteAmount.toLocaleString()} · {item.sowClauseSection}{' '}
                      {item.preview}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => approveAndSendScope(item.id)}
                      className="px-3 py-1.5 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
                    >
                      Approve &amp; Send
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToScope(item.id)}
                      className="px-3 py-1.5 rounded-btn bg-surface text-on-surface border border-border font-label text-label-md hover:bg-surface-inset transition-colors whitespace-nowrap"
                    >
                      Review Clause
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-5 flex items-center justify-between gap-3 bg-healthy-bg/40">
                <p className="font-body text-body-sm text-healthy">
                  All flagged change orders approved &amp; reflected in live net margin (
                  {metrics.baselineNetMarginPct.toFixed(1)}%).
                </p>
                <button
                  type="button"
                  onClick={() => setRoute('scope-firewall')}
                  className="px-3 py-1.5 rounded-btn bg-surface text-on-surface border border-border font-label text-label-sm hover:bg-surface-inset whitespace-nowrap"
                >
                  Open Firewall
                </button>
              </div>
            )}

            {/* Meridian Check-in */}
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-inset transition-colors duration-100">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-title text-title-sm text-on-surface">
                    Meridian FinTech · Internal Check-in
                  </h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface text-muted border border-border font-label text-label-sm">
                    Slack
                  </span>
                </div>
                <p className="font-mono text-mono-sm text-muted tabular-nums">
                  Rohan Nair ·{' '}
                  {meridianDeliverable?.passiveSignal ?? '0 Figma edits · 72h silent'}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateToAudit('deliv-1')}
                  className={`px-3 py-1.5 rounded-btn font-label text-label-md transition-opacity whitespace-nowrap ${
                    meridianDeliverable?.dmSent
                      ? 'bg-surface-inset text-muted border border-border'
                      : 'bg-primary text-on-primary hover:opacity-90'
                  }`}
                >
                  {meridianDeliverable?.dmSent ? 'View Check-in' : 'Send Check-in'}
                </button>
              </div>
            </div>

            {/* Verve Expansion Memo */}
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-inset transition-colors duration-100">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-title text-title-sm text-on-surface">
                    Verve Health · Expansion Memo
                  </h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-healthy-bg text-healthy border border-healthy-border font-label text-label-sm">
                    +$2,000/mo
                  </span>
                </div>
                <p className="font-mono text-mono-sm text-muted tabular-nums">
                  64d to renewal · 56.6% margin · CRO add-on pitch ready
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateToClient('verve-health')}
                className="px-3 py-1.5 rounded-btn bg-surface text-on-surface border border-border font-label text-label-md hover:bg-surface-inset transition-colors whitespace-nowrap shrink-0"
              >
                Open Memo
              </button>
            </div>

            {/* Solis-Tier Outbound Batch */}
            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-surface-inset transition-colors duration-100">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-title text-title-sm text-on-surface">
                    Solis-Tier CRO · 4 Outbound Drafts
                  </h3>
                  {metrics.croGateOpen ? (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-healthy-bg text-healthy border border-healthy-border font-label text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-healthy" />
                      <span>GREENLIT</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-bleeding-bg text-bleeding border border-bleeding-border font-label text-label-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-bleeding" />
                      <span>PAUSED</span>
                    </span>
                  )}
                </div>
                <p className="font-mono text-mono-sm text-muted tabular-nums">
                  $155/hr avg margin · 42 hrs/wk open in 21 days
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoute('growth-gate')}
                className="px-3 py-1.5 rounded-btn bg-surface text-on-surface border border-border font-label text-label-md hover:bg-surface-inset transition-colors whitespace-nowrap shrink-0"
              >
                Inspect Batch
              </button>
            </div>
          </div>
        </div>

        {/* Right (5 cols): Client Commercial Health Table */}
        <div className="lg:col-span-5 bg-surface border border-border rounded-lg overflow-hidden">
          <header className="px-5 py-4 border-b border-border flex items-center justify-between gap-4">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Client Commercial Health
              </h2>
              <p className="font-body text-body-sm text-muted">
                Current month passive reconstruction
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRoute('profit-guru')}
              className="font-label text-label-md text-muted hover:text-on-surface transition-colors whitespace-nowrap"
            >
              All clients
            </button>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-background">
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-label text-label-sm text-muted whitespace-nowrap"
                  >
                    Client
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2.5 font-label text-label-sm text-muted text-right whitespace-nowrap"
                  >
                    Fee
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2.5 font-label text-label-sm text-muted text-right whitespace-nowrap"
                  >
                    Eff. Rate
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-2.5 font-label text-label-sm text-muted text-right whitespace-nowrap"
                  >
                    Margin
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-2.5 font-label text-label-sm text-muted text-right whitespace-nowrap"
                  >
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {state.clients.map((client) => {
                  const recovered = state.scopeMessages
                    .filter(
                      (m) =>
                        m.clientId === client.id && m.status === 'approved_sent'
                    )
                    .reduce((s, m) => s + m.quoteAmount, 0);
                  const econ = getClientEconomics(client, recovered);
                  const effRateDisplay = Math.round(
                    econ.adjustedFee / Math.max(client.reconstructedHours, 1)
                  );
                  const marginDisplay = econ.adjustedMarginPct;
                  const statusLabel =
                    marginDisplay < 0
                      ? 'Bleeding'
                      : marginDisplay < 30
                      ? 'At Risk'
                      : marginDisplay < 50
                      ? 'Watch'
                      : 'Healthy';

                  const toneText =
                    statusLabel === 'Bleeding'
                      ? 'text-bleeding'
                      : statusLabel === 'At Risk' || statusLabel === 'Watch'
                      ? 'text-watch'
                      : 'text-healthy';
                  const pillClass =
                    statusLabel === 'Bleeding'
                      ? 'bg-bleeding-bg text-bleeding border-bleeding-border'
                      : statusLabel === 'At Risk' || statusLabel === 'Watch'
                      ? 'bg-watch-bg text-watch border-watch-border'
                      : 'bg-healthy-bg text-healthy border-healthy-border';
                  const dotClass =
                    statusLabel === 'Bleeding'
                      ? 'bg-bleeding'
                      : statusLabel === 'At Risk' || statusLabel === 'Watch'
                      ? 'bg-watch'
                      : 'bg-healthy';

                  return (
                    <tr
                      key={client.id}
                      onClick={() => navigateToClient(client.id)}
                      className="hover:bg-surface-inset transition-colors duration-100 cursor-pointer"
                    >
                      <td className="px-4 py-3 font-title text-title-sm text-on-surface whitespace-nowrap hover:underline">
                        {client.name}
                      </td>
                      <td className="px-3 py-3 font-mono text-mono-sm text-on-surface text-right tabular-nums whitespace-nowrap">
                        ${econ.adjustedFee.toLocaleString()}
                      </td>
                      <td
                        className={`px-3 py-3 font-mono text-mono-sm text-right tabular-nums whitespace-nowrap ${toneText}`}
                      >
                        ${effRateDisplay}/hr
                      </td>
                      <td
                        className={`px-3 py-3 font-mono text-mono-sm text-right tabular-nums whitespace-nowrap ${toneText}`}
                      >
                        {marginDisplay.toFixed(1)}%
                      </td>
                      <td className="px-4 py-3 text-right whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-label text-label-sm ${pillClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
                          {statusLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};
