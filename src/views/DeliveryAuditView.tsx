import React, { useMemo, useState } from 'react';
import {
  Code2,
  FolderOpen,
  Loader2,
  Mail,
  PenTool,
  RefreshCw,
  X,
} from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';
import { Deliverable } from '../types/plumb';

type AuditFilter = 'all' | 'contradictions' | 'on_track';

function renderSignalIcon(icon: Deliverable['signalIcon'], className: string) {
  switch (icon) {
    case 'figma':
      return <PenTool className={className} aria-hidden="true" />;
    case 'drive':
      return <FolderOpen className={className} aria-hidden="true" />;
    case 'mail':
      return <Mail className={className} aria-hidden="true" />;
    case 'code':
      return <Code2 className={className} aria-hidden="true" />;
    case 'sync':
      return <RefreshCw className={className} aria-hidden="true" />;
  }
}

export const DeliveryAuditView: React.FC = () => {
  const {
    state,
    isBusy,
    setSelectedDeliverableId,
    sendDeliverablePing,
    postTeamReply,
  } = usePlumb();

  const [filter, setFilter] = useState<AuditFilter>('all');
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [replyDraft, setReplyDraft] = useState('');

  const contradictionCount = state.deliverables.filter(
    (d) => d.flag === 'Contradiction' || d.flag === 'At Risk'
  ).length;
  const stalledCount = state.deliverables.filter(
    (d) => d.flag === 'Client Stalled'
  ).length;

  const filtered = useMemo(() => {
    return state.deliverables.filter((d) => {
      if (filter === 'all') return true;
      if (filter === 'contradictions') {
        return d.flag === 'Contradiction' || d.flag === 'At Risk';
      }
      return d.flag === 'Verified';
    });
  }, [state.deliverables, filter]);

  const selected =
    state.deliverables.find((d) => d.id === state.selectedDeliverableId) ||
    state.deliverables[0];

  const handleOpenRow = (id: string) => {
    setSelectedDeliverableId(id);
    setDrawerOpen(true);
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !replyDraft.trim()) return;
    postTeamReply(selected.id, replyDraft);
    setReplyDraft('');
  };

  return (
    <main className="flex-1 flex flex-col xl:flex-row min-h-0">
      <div className="flex-1 p-4 sm:p-6 flex flex-col gap-6 min-w-0">
        {/* Top Summary Bar */}
        <div className="bg-surface border border-border rounded-lg p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-mono-lg text-on-surface tabular-nums">
                {state.deliverables.length}
              </span>
              <span className="font-label text-label-md text-muted">
                Active Deliverables
              </span>
            </div>
            <div className="h-5 w-px bg-border hidden sm:block" aria-hidden="true" />
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-mono-lg text-bleeding tabular-nums">
                {contradictionCount}
              </span>
              <span className="font-label text-label-md text-muted">
                Artifact Contradictions
              </span>
            </div>
            <div className="h-5 w-px bg-border hidden sm:block" aria-hidden="true" />
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-mono-lg text-watch tabular-nums">
                {stalledCount}
              </span>
              <span className="font-label text-label-md text-muted">
                Client-Side Stall
              </span>
            </div>
          </div>

          <div className="inline-flex bg-surface-inset p-1 rounded-btn border border-border gap-1">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'contradictions', label: 'Contradictions' },
                { id: 'on_track', label: 'On Track' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-surface text-on-surface border border-border font-semibold'
                    : 'text-muted hover:text-on-surface border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Primary Matrix Table */}
        <div className="bg-surface border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border bg-background">
                  <th
                    scope="col"
                    className="px-4 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                  >
                    Deliverable &amp; Client
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                  >
                    Assignee
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                  >
                    Claimed Status
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                  >
                    Passive Artifact Signal
                  </th>
                  <th
                    scope="col"
                    className="px-3 py-3 font-label text-label-sm text-muted whitespace-nowrap"
                  >
                    Audit Flag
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
                {filtered.map((item) => {
                  const isSelected = drawerOpen && selected?.id === item.id;
                  const toneText =
                    item.flag === 'At Risk'
                      ? 'text-bleeding'
                      : item.flag === 'Contradiction' ||
                        item.flag === 'Client Stalled'
                      ? 'text-watch'
                      : 'text-healthy';
                  const pillStyle =
                    item.flag === 'At Risk'
                      ? 'bg-bleeding-bg text-bleeding border-bleeding-border'
                      : item.flag === 'Contradiction' ||
                        item.flag === 'Client Stalled'
                      ? 'bg-watch-bg text-watch border-watch-border'
                      : 'bg-healthy-bg text-healthy border-healthy-border';
                  const dotColor =
                    item.flag === 'At Risk'
                      ? 'bg-bleeding'
                      : item.flag === 'Contradiction' ||
                        item.flag === 'Client Stalled'
                      ? 'bg-watch'
                      : 'bg-healthy';

                  return (
                    <tr
                      key={item.id}
                      onClick={() => handleOpenRow(item.id)}
                      className={`cursor-pointer transition-colors duration-100 ${
                        isSelected ? 'bg-surface-inset' : 'hover:bg-surface-inset'
                      }`}
                    >
                      <td className="px-4 py-4">
                        <p className="font-title text-title-sm text-on-surface">
                          {item.name}
                        </p>
                        <p className="font-body text-body-sm text-muted">
                          {item.clientName}
                        </p>
                      </td>
                      <td className="px-3 py-4 font-body text-body-sm text-on-surface whitespace-nowrap">
                        {item.assignee}
                      </td>
                      <td className="px-3 py-4 font-mono text-mono-sm text-on-surface tabular-nums whitespace-nowrap">
                        {item.claimedStatus}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 font-mono text-mono-sm tabular-nums ${toneText}`}
                        >
                          {renderSignalIcon(item.signalIcon, 'w-4 h-4 shrink-0')}
                          {item.passiveSignal}
                        </span>
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border font-label text-label-sm ${pillStyle}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                          {item.flag}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenRow(item.id);
                          }}
                          className={`px-3 py-1.5 rounded-btn font-label text-label-sm transition-colors ${
                            isSelected
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface text-on-surface border border-border hover:bg-surface-inset'
                          }`}
                        >
                          {item.dmSent ? 'Sent · View' : item.actionLabel}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Right Slide-Over Drawer */}
      {drawerOpen && selected && (
        <aside
          aria-label="Deliverable contradiction details"
          className="w-full xl:w-[340px] shrink-0 bg-surface border-t xl:border-t-0 xl:border-l border-border p-5 sm:p-6 flex flex-col justify-between gap-6"
        >
          <div className="flex flex-col gap-6">
            <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
              <div>
                <h2 className="font-headline text-headline-md text-on-surface">
                  {selected.name}
                </h2>
                <p className="font-body text-body-sm text-muted">
                  {selected.assignee} · {selected.clientName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close drawer"
                className="w-7 h-7 rounded-btn border border-border flex items-center justify-center text-muted hover:text-on-surface hover:bg-surface-inset shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Artifact Contradiction Timeline */}
            <div className="flex flex-col gap-3">
              <h3 className="font-label text-label-md text-muted uppercase tracking-wider">
                Signal Timeline
              </h3>
              <div className="flex flex-col gap-3 border-l border-border pl-3.5 ml-1">
                {selected.timeline.map((evt) => (
                  <div key={evt.id} className="flex flex-col gap-0.5">
                    <span
                      className={`font-mono text-mono-xs tabular-nums ${
                        evt.tone === 'watch'
                          ? 'text-watch'
                          : evt.tone === 'bleeding'
                          ? 'text-bleeding'
                          : evt.tone === 'healthy'
                          ? 'text-healthy'
                          : 'text-muted'
                      }`}
                    >
                      {evt.timeLabel}
                    </span>
                    <p className="font-body text-body-sm text-on-surface leading-snug">
                      {evt.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Resolved Note Banner */}
            {selected.resolvedNote && (
              <div className="rounded-lg border border-healthy-border bg-healthy-bg p-3.5 flex flex-col gap-1">
                <span className="font-mono text-mono-xs uppercase tracking-wider text-healthy">
                  Audit Resolution Note
                </span>
                <p className="font-body text-body-sm text-on-surface leading-snug">
                  {selected.resolvedNote}
                </p>
              </div>
            )}

            {/* Pre-drafted Internal DM */}
            <div className="flex flex-col gap-2.5">
              <span className="font-label text-label-sm text-muted">
                Targeted Slack DM Draft
              </span>
              <div className="bg-surface-inset border border-border rounded-lg p-3.5 font-body text-body-sm text-on-surface leading-relaxed">
                “{selected.draftDm}”
              </div>
              <button
                type="button"
                disabled={selected.dmSent}
                onClick={() => sendDeliverablePing(selected.id)}
                className="w-full px-3.5 py-2 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90 disabled:opacity-55 transition-opacity"
              >
                {selected.dmSent ? 'Slack DM Sent' : 'Send Slack DM'}
              </button>
            </div>
          </div>

          {/* Simulate Team Reply */}
          <form
            onSubmit={handleReplySubmit}
            className="pt-4 border-t border-border flex flex-col gap-2"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-muted">
                Simulate Team Reply
              </span>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={replyDraft}
                  disabled={isBusy.resolve}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  placeholder="Waiting on Meridian copy..."
                  className="flex-1 min-w-0 rounded-btn border border-border bg-background px-2.5 py-1.5 font-body text-body-sm text-on-surface focus:border-primary focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isBusy.resolve || !replyDraft.trim()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-btn bg-surface text-on-surface border border-border font-label text-label-sm hover:bg-surface-inset shrink-0 disabled:opacity-50 transition-colors"
                >
                  {isBusy.resolve && (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  )}
                  {isBusy.resolve ? 'Auditing' : 'Post Reply'}
                </button>
              </div>
            </label>
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              <button
                type="button"
                onClick={() => setReplyDraft('Updated Figma & pushed latest link')}
                className="px-2 py-0.5 rounded-full bg-surface-inset border border-border font-mono text-mono-xs text-muted hover:text-on-surface transition-colors"
              >
                “Updated &amp; pushed”
              </button>
              <button
                type="button"
                onClick={() => setReplyDraft('Waiting on Meridian compliance copy')}
                className="px-2 py-0.5 rounded-full bg-surface-inset border border-border font-mono text-mono-xs text-muted hover:text-on-surface transition-colors"
              >
                “Waiting on client copy”
              </button>
            </div>
          </form>
        </aside>
      )}
    </main>
  );
};
