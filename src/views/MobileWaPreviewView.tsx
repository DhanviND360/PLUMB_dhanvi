import React, { useState } from 'react';
import { ArrowLeft, MoreVertical } from 'lucide-react';
import { PlumbLogo } from '../components/PlumbLogo';
import { usePlumb } from '../store/PlumbContext';

export const MobileWaPreviewView: React.FC = () => {
  const {
    state,
    setRoute,
    approveAndSendScope,
    absorbAsGoodwill,
    sendDeliverablePing,
  } = usePlumb();

  const [expandedClauseIds, setExpandedClauseIds] = useState<Record<string, boolean>>({});

  const toggleClause = (id: string) => {
    setExpandedClauseIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Show primary Kestrel item plus any other newly simulated pending items
  const primaryMsg = state.scopeMessages.find((m) => m.id === 'scope-1') || state.scopeMessages[0];
  const extraPending = state.scopeMessages.filter(
    (m) =>
      m.classification === 'OUT_OF_SCOPE' &&
      m.id !== primaryMsg?.id &&
      m.id !== 'scope-2' &&
      m.id !== 'scope-3'
  );
  const meridianDeliverable = state.deliverables.find((d) => d.id === 'deliv-1');

  const itemsToDisplay = [...extraPending, ...(primaryMsg ? [primaryMsg] : [])];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 gap-5 bg-background">
      {/* Subtle Caption Above */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => setRoute('founder-brief')}
          className="font-label text-label-md text-muted hover:text-on-surface transition-colors"
        >
          ← Back to Founder Brief
        </button>
        <span className="text-border hidden sm:inline">|</span>
        <p className="font-mono text-mono-sm text-muted">
          Founder Mobile View · Zero Dashboard Required
        </p>
      </div>

      {/* Centered Clean Light-Mode Mobile Phone Frame (390x844px) */}
      <div className="w-full max-w-[390px] h-[780px] sm:h-[820px] bg-surface border border-border rounded-3xl p-2.5 flex flex-col overflow-hidden shadow-sm">
        <div className="flex-1 rounded-[20px] border border-border overflow-hidden flex flex-col bg-wa-canvas">
          {/* Authentic WhatsApp Header */}
          <header className="bg-surface border-b border-border px-4 py-3 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setRoute('founder-brief')}
                aria-label="Back to desktop workspace"
                className="text-on-surface hover:opacity-70"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
                <PlumbLogo color="#FFFFFF" size={14} />
              </div>
              <div>
                <h1 className="font-title text-title-sm text-on-surface">
                  Plumb Supervisor
                </h1>
                <p className="font-label text-label-sm text-healthy">
                  Business Account
                </p>
              </div>
            </div>
            <MoreVertical className="w-5 h-5 text-muted" aria-hidden="true" />
          </header>

          {/* Chat Canvas (#EFEAE2) */}
          <div className="flex-1 p-3 flex flex-col gap-3 overflow-y-auto">
            <div className="self-center px-3 py-1 rounded-full bg-surface/90 border border-border font-mono text-mono-xs text-muted">
              TODAY
            </div>

            {itemsToDisplay.map((msg) => {
              const showClause = !!expandedClauseIds[msg.id];
              return (
                <div key={msg.id} className="flex flex-col gap-2.5">
                  {/* Bubble 1: Drift Alert */}
                  <article className="bg-surface border border-border rounded-lg p-3 max-w-[92%] flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-on-surface font-semibold">
                        Plumb
                      </span>
                      <span className="font-mono text-mono-xs text-muted tabular-nums">
                        {msg.timestamp}
                      </span>
                    </div>
                    <p className="font-body text-body-sm text-on-surface leading-relaxed">
                      Scope drift caught on{' '}
                      <span className="font-semibold">{msg.clientName}</span> (
                      {msg.channel}). {msg.senderName} requested: “{msg.bodyHighlight}”
                      Conflicts with{' '}
                      <span className="font-mono text-mono-xs">
                        SOW {msg.sowClauseSection.replace('Section ', '§')}
                      </span>
                      . Estimated impact:{' '}
                      <span className="font-mono text-mono-xs font-medium tabular-nums">
                        {msg.estimatedHours} hrs / ${msg.quoteAmount.toLocaleString()}
                      </span>
                      .
                    </p>
                  </article>

                  {/* Bubble 2: Quote Preview + Actions */}
                  <div className="max-w-[92%] flex flex-col gap-1.5">
                    <article className="bg-surface border border-border rounded-lg p-3 flex flex-col gap-1.5">
                      <div className="flex items-center justify-between border-b border-border pb-1 gap-2">
                        <span className="font-mono text-mono-xs text-muted">
                          DRAFT REPLY PREVIEW
                        </span>
                        <span className="font-mono text-mono-xs text-on-surface font-semibold tabular-nums">
                          ${msg.quoteAmount.toLocaleString()} Change Order
                        </span>
                      </div>
                      <p className="font-body text-body-sm text-muted leading-relaxed whitespace-pre-line line-clamp-5">
                        {msg.draftReply}
                      </p>
                    </article>

                    {showClause && (
                      <article className="bg-surface-inset border border-border rounded-lg p-3 flex flex-col gap-1">
                        <span className="font-mono text-mono-xs text-on-surface font-medium">
                          {msg.sowDoc} · {msg.sowClauseSection} · p.{msg.sowClausePage}
                        </span>
                        <p className="font-body text-body-sm text-on-surface leading-snug">
                          {msg.sowClauseQuote}
                        </p>
                      </article>
                    )}

                    {msg.status === 'approved_sent' ? (
                      <div className="w-full py-2 px-3 rounded-btn bg-healthy-bg text-healthy border border-healthy-border font-label text-label-md text-center">
                        Approved &amp; Sent (${msg.quoteAmount.toLocaleString()})
                      </div>
                    ) : msg.status === 'absorbed_goodwill' ? (
                      <div className="w-full py-2 px-3 rounded-btn bg-watch-bg text-watch border border-watch-border font-label text-label-md text-center">
                        Absorbed as Goodwill · Logged
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => approveAndSendScope(msg.id)}
                          className="w-full py-2 px-3 rounded-btn bg-primary text-on-primary font-label text-label-md text-center hover:opacity-90 transition-opacity"
                        >
                          Approve ${msg.quoteAmount.toLocaleString()} Draft
                        </button>
                        <button
                          type="button"
                          onClick={() => absorbAsGoodwill(msg.id)}
                          className="w-full py-2 px-3 rounded-btn bg-surface text-on-surface border border-border font-label text-label-md text-center hover:bg-surface-inset transition-colors"
                        >
                          Absorb as Goodwill
                        </button>
                      </>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleClause(msg.id)}
                      className="w-full py-2 px-3 rounded-btn bg-surface text-muted border border-border font-label text-label-md text-center hover:text-on-surface transition-colors"
                    >
                      {showClause ? 'Hide SOW Clause' : 'Show SOW Clause'}
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Bubble 3: Delivery Check Digest */}
            {meridianDeliverable && (
              <div className="max-w-[92%] flex flex-col gap-1.5 mt-1">
                <article className="bg-surface border border-border rounded-lg p-3 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-watch font-semibold">
                      Delivery Check
                    </span>
                    <span className="font-mono text-mono-xs text-muted tabular-nums">
                      09:44 AM
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface leading-relaxed">
                    Delivery check: Rohan’s Meridian Onboarding v3 shows{' '}
                    <span className="font-mono text-mono-xs font-medium">
                      {meridianDeliverable.passiveSignal}
                    </span>
                    . Tap to send Slack nudge.
                  </p>
                </article>
                <button
                  type="button"
                  disabled={meridianDeliverable.dmSent}
                  onClick={() => sendDeliverablePing(meridianDeliverable.id)}
                  className="w-full py-2 px-3 rounded-btn bg-surface text-on-surface border border-border font-label text-label-md text-center hover:bg-surface-inset disabled:opacity-60 transition-colors"
                >
                  {meridianDeliverable.dmSent ? 'Check-in Sent' : 'Send Check-in'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
