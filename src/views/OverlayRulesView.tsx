import React, { useState } from 'react';
import { Lock, Plus, RotateCcw, X } from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';

export const OverlayRulesView: React.FC = () => {
  const {
    state,
    syncIntegration,
    toggleIntegrationConnection,
    updateThresholds,
    addContractor,
    removeContractor,
    resetDemoData,
    pushToast,
  } = usePlumb();

  const [newContractor, setNewContractor] = useState('');

  const handleAddContractor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContractor.trim()) return;
    addContractor(newContractor);
    setNewContractor('');
  };

  const contractorCount = state.team.filter((m) => m.isContractor).length;

  return (
    <main className="flex-1 p-4 sm:p-6 flex flex-col gap-6 max-w-[1200px] w-full mx-auto">
      {/* Top Flat-Pricing & Team Roster Card */}
      <section className="bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-on-surface">
              Plumb Overlay Plan — $299/mo flat · Unlimited seats &amp; rotating contractors
            </h2>
            <p className="font-body text-body-sm text-muted">
              Zero per-seat tax. {state.team.length} active Northstar Creative seats ({contractorCount} rotating contractors at $0 extra).
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemoData}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn border border-border font-label text-label-sm text-muted hover:text-on-surface hover:bg-surface-inset transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset Demo Data
          </button>
        </div>

        {/* Full 9-Person Team Roster */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {state.team.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg bg-background border border-border"
            >
              <div className="min-w-0">
                <p className="font-title text-title-sm text-on-surface truncate">
                  {member.name}
                </p>
                <p className="font-body text-body-sm text-muted truncate">
                  {member.role}
                </p>
              </div>
              {member.isContractor ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-healthy-bg text-healthy border border-healthy-border font-mono text-mono-xs shrink-0 tabular-nums">
                  $0 Extra Seat
                </span>
              ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface text-muted border border-border font-mono text-mono-xs shrink-0">
                  Core
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Dynamic Rotating Contractors */}
        <div className="pt-4 border-t border-border flex flex-wrap items-center gap-2">
          <span className="font-label text-label-sm text-muted mr-1">
            Rotating Contractor Pool:
          </span>
          {state.contractors.map((c) => (
            <span
              key={c.id}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-inset border border-border font-mono text-mono-xs text-on-surface"
            >
              <span>
                {c.name} ({c.role} · ${c.cost})
              </span>
              <button
                type="button"
                onClick={() => removeContractor(c.id)}
                aria-label={`Remove ${c.name}`}
                className="text-muted hover:text-on-surface"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <form onSubmit={handleAddContractor} className="inline-flex items-center gap-1.5">
            <input
              type="text"
              value={newContractor}
              onChange={(e) => setNewContractor(e.target.value)}
              placeholder="Add contractor..."
              className="w-36 rounded-full border border-border bg-background px-3 py-1 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-surface font-label text-label-sm text-on-surface hover:bg-surface-inset transition-colors"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              Add ($0)
            </button>
          </form>
        </div>
      </section>

      {/* Integrations Grid (3x2) */}
      <section className="flex flex-col gap-3">
        <h2 className="font-headline text-headline-md text-on-surface">
          Connected Workspace Channels
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {state.integrations.map((int) => (
            <article
              key={int.id}
              className="bg-surface border border-border rounded-lg p-5 flex flex-col justify-between gap-4 h-full"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-title text-title-sm text-on-surface">
                    {int.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => toggleIntegrationConnection(int.id)}
                    className={`inline-flex items-center gap-1.5 font-label text-label-sm mt-1 ${
                      int.connected ? 'text-healthy' : 'text-muted'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        int.connected ? 'bg-healthy' : 'bg-border'
                      }`}
                    />
                    {int.connected ? 'Connected' : 'Paused (click to reconnect)'}
                  </button>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-surface-inset border border-border font-mono text-mono-xs text-muted shrink-0">
                  {int.accessMode}
                </span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div>
                  <p className="font-mono text-mono-sm text-on-surface tabular-nums">
                    {int.metricLabel}
                  </p>
                  <p className="font-mono text-mono-xs text-muted">
                    {int.syncing ? 'Syncing...' : int.lastSynced}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={!int.connected || int.syncing}
                  onClick={() => syncIntegration(int.id)}
                  className="px-2.5 py-1 rounded-btn border border-border font-label text-label-sm text-on-surface hover:bg-surface-inset disabled:opacity-50 transition-colors"
                >
                  {int.syncing ? 'Syncing...' : 'Run Passive Sync'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Autonomy Guardrails Card */}
      <section className="bg-surface border border-border rounded-lg overflow-hidden">
        <header className="px-5 py-4 border-b border-border">
          <h2 className="font-headline text-headline-md text-on-surface">
            Autonomy Guardrails &amp; Commercial Floors
          </h2>
          <p className="font-body text-body-sm text-muted">
            Hard-locked human-in-the-loop policies prevent autonomous client messaging. Drag sliders to live-update Growth Gate.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-border">
          {/* Hard-Locked Policies */}
          <div className="p-5 sm:p-6 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-muted uppercase tracking-wider">
              Locked Execution Policies
            </h3>
            {[
              { label: 'External Client Replies', value: 'Draft-Only' },
              { label: 'WhatsApp Quotes', value: 'Founder Approval' },
              { label: 'Outbound Sales', value: 'Human Approval Required' },
            ].map((pol, i) => (
              <div
                key={pol.label}
                className={`flex items-center justify-between gap-3 py-2.5 ${
                  i < 2 ? 'border-b border-border' : ''
                }`}
              >
                <span className="font-title text-title-sm text-on-surface">
                  {pol.label}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    pushToast(
                      `${pol.label} is hard-locked to ${pol.value} to protect client trust.`
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-inset border border-border font-mono text-mono-xs text-on-surface hover:bg-border/60 transition-colors shrink-0"
                >
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  {pol.value}
                </button>
              </div>
            ))}
          </div>

          {/* Live Adjustable Threshold Sliders */}
          <div className="p-5 sm:p-6 flex flex-col gap-5">
            <h3 className="font-label text-label-md text-muted uppercase tracking-wider">
              Adjustable Thresholds
            </h3>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-on-surface">
                  Auto-Flag Threshold ($)
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  ${state.thresholds.autoFlagDriftUsd.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={1000}
                step={50}
                value={state.thresholds.autoFlagDriftUsd}
                onChange={(e) =>
                  updateThresholds({
                    autoFlagDriftUsd: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between font-mono text-mono-xs text-muted tabular-nums">
                <span>$100</span>
                <span>$500</span>
                <span>$1,000</span>
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-on-surface">
                  Min Greenlit Rate ($/hr)
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  ${state.thresholds.minGreenlitRate}/hr
                </span>
              </div>
              <input
                type="range"
                min={40}
                max={180}
                step={5}
                value={state.thresholds.minGreenlitRate}
                onChange={(e) =>
                  updateThresholds({
                    minGreenlitRate: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between font-mono text-mono-xs text-muted tabular-nums">
                <span>$40/hr</span>
                <span>$120/hr</span>
                <span>$180/hr</span>
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-4">
                <span className="font-body text-body-md text-on-surface">
                  Max Pod Utilization (%)
                </span>
                <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                  {state.thresholds.maxPodUtilizationPct}%
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={120}
                step={2}
                value={state.thresholds.maxPodUtilizationPct}
                onChange={(e) =>
                  updateThresholds({
                    maxPodUtilizationPct: parseInt(e.target.value, 10),
                  })
                }
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between font-mono text-mono-xs text-muted tabular-nums">
                <span>50%</span>
                <span>85%</span>
                <span>120%</span>
              </div>
            </label>
          </div>
        </div>
      </section>
    </main>
  );
};
