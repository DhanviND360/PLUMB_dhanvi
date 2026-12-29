import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  FileText,
  Hash,
  Lock,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';
import { ScopeMessage } from '../types/plumb';

type PrimaryFilter = 'needs_review' | 'all';
type ChannelFilter = 'all' | 'WhatsApp' | 'Gmail' | 'Slack';
type DraftTone = 'Direct' | 'Warm' | 'Firm';

function buildToneDraft(msg: ScopeMessage, tone: DraftTone): string {
  const firstName = msg.senderName.split(' ')[0] || 'there';
  const amount = `$${msg.quoteAmount.toLocaleString()}`;
  const hours = `${msg.estimatedHours} hrs`;
  const ref = `${msg.sowDoc} (${msg.sowClauseSection})`;

  if (tone === 'Warm') {
    return `Hi ${firstName},\n\nWe'd love to help your team get this shipped. Since it falls just outside our current retainer (${ref}), we put together a simple fixed change order for ${amount} (${hours}).\n\nJust reply "approved" and we'll get it moving in this sprint!`;
  }
  if (tone === 'Firm') {
    return `Hi ${firstName},\n\nPer ${ref}, this request sits outside our signed retainer scope and requires written approval before delivery starts.\n\nWe've scoped it as a fixed ${amount} change order (${hours}). Reply "approved" to authorize and lock a delivery slot.`;
  }
  return `Hi ${firstName},\n\nHappy to jump on this for your team. Because this sits outside our signed retainer inclusions (${ref}), we've scoped it as a fixed ${amount} change order (${hours}).\n\nReply "approved" and we'll slot this into the sprint immediately.`;
}

function getChannelSlug(clientName: string): string {
  return `#${clientName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

export const ScopeFirewallView: React.FC = () => {
  const {
    state,
    metrics,
    setSelectedScopeId,
    updateScopeDraft,
    approveAndSendScope,
    absorbAsGoodwill,
    dismissScopeAsInScope,
    navigateToClient,
  } = usePlumb();

  const [primaryFilter, setPrimaryFilter] = useState<PrimaryFilter>('all');
  const [channelFilter, setChannelFilter] = useState<ChannelFilter>('all');
  const [activeTone, setActiveTone] = useState<DraftTone>('Direct');

  const needsReviewCount = useMemo(
    () =>
      state.scopeMessages.filter(
        (m) => m.classification === 'OUT_OF_SCOPE' && m.status === 'pending'
      ).length,
    [state.scopeMessages]
  );

  const filteredMessages = useMemo(() => {
    return state.scopeMessages.filter((m) => {
      if (
        primaryFilter === 'needs_review' &&
        !(m.classification === 'OUT_OF_SCOPE' && m.status === 'pending')
      ) {
        return false;
      }
      if (channelFilter !== 'all' && m.channel !== channelFilter) {
        return false;
      }
      return true;
    });
  }, [state.scopeMessages, primaryFilter, channelFilter]);

  const selected = useMemo(() => {
    return (
      filteredMessages.find((m) => m.id === state.selectedScopeId) ||
      filteredMessages[0] ||
      state.scopeMessages.find((m) => m.id === state.selectedScopeId) ||
      state.scopeMessages[0]
    );
  }, [filteredMessages, state.scopeMessages, state.selectedScopeId]);

  const advanceToNextPending = useCallback(
    (resolvedId: string) => {
      const next = state.scopeMessages.find(
        (m) =>
          m.id !== resolvedId &&
          m.classification === 'OUT_OF_SCOPE' &&
          m.status === 'pending'
      );
      if (next) {
        setSelectedScopeId(next.id);
      }
    },
    [state.scopeMessages, setSelectedScopeId]
  );

  const handleApprove = useCallback(() => {
    if (!selected || selected.status !== 'pending') return;
    approveAndSendScope(
      selected.id,
      selected.quoteAmount,
      selected.estimatedHours,
      selected.draftReply
    );
    advanceToNextPending(selected.id);
  }, [selected, approveAndSendScope, advanceToNextPending]);

  const handleGoodwill = useCallback(() => {
    if (!selected || selected.status !== 'pending') return;
    absorbAsGoodwill(selected.id, selected.quoteAmount);
    advanceToNextPending(selected.id);
  }, [selected, absorbAsGoodwill, advanceToNextPending]);

  const handleDismiss = useCallback(() => {
    if (!selected || selected.status !== 'pending') return;
    dismissScopeAsInScope(selected.id);
    advanceToNextPending(selected.id);
  }, [selected, dismissScopeAsInScope, advanceToNextPending]);

  // Keyboard triage: ↑/↓ moves queue, ⌘/Ctrl+Enter approves current item
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        if (selected && selected.status === 'pending') {
          e.preventDefault();
          handleApprove();
        }
        return;
      }

      if (isEditing || filteredMessages.length === 0 || !selected) return;

      const idx = filteredMessages.findIndex((m) => m.id === selected.id);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const nextIdx = idx < filteredMessages.length - 1 ? idx + 1 : 0;
        setSelectedScopeId(filteredMessages[nextIdx].id);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prevIdx = idx > 0 ? idx - 1 : filteredMessages.length - 1;
        setSelectedScopeId(filteredMessages[prevIdx].id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filteredMessages, selected, setSelectedScopeId, handleApprove]);

  const handleQuoteChange = (raw: string) => {
    if (!selected) return;
    const numeric = parseFloat(raw.replace(/[^0-9.]/g, ''));
    if (!Number.isNaN(numeric)) {
      updateScopeDraft(selected.id, { quoteAmount: Math.round(numeric) });
    }
  };

  const handleHoursChange = (raw: string) => {
    if (!selected) return;
    const numeric = parseFloat(raw.replace(/[^0-9.]/g, ''));
    if (!Number.isNaN(numeric)) {
      updateScopeDraft(selected.id, { estimatedHours: numeric });
    }
  };

  const applyTone = (tone: DraftTone) => {
    setActiveTone(tone);
    if (!selected || selected.status !== 'pending') return;
    updateScopeDraft(selected.id, { draftReply: buildToneDraft(selected, tone) });
  };

  // Projected margin delta shown in the Obsidian Verdict Strip
  const projectedMarginPct = useMemo(() => {
    if (!selected || selected.quoteAmount <= 0) {
      return metrics.baselineNetMarginPct;
    }
    const nextRev = metrics.baselineMonthlyRevenue + selected.quoteAmount;
    const nextProfit = metrics.baselineNetProfit + selected.quoteAmount;
    return Number(((nextProfit / Math.max(nextRev, 1)) * 100).toFixed(1));
  }, [selected, metrics]);

  const isOutPending =
    selected?.classification === 'OUT_OF_SCOPE' && selected?.status === 'pending';

  return (
    <main className="flex-1 bg-[#F5F5F7] p-4 pt-3 lg:overflow-hidden flex flex-col lg:flex-row gap-4 min-h-0">
      {/* Left Queue Rail (300px fixed, floating clean on canvas) */}
      <section
        aria-label="Scope review queue"
        className="w-full lg:w-[300px] shrink-0 flex flex-col gap-3 min-h-0 max-h-[300px] lg:max-h-none"
      >
        {/* Single-Row Compact Filter Bar (never wraps onto 2 lines) */}
        <div className="flex items-center justify-between gap-2 shrink-0">
          <div className="inline-flex items-center p-0.5 rounded-full bg-black/[0.05] shrink-0">
            <button
              type="button"
              onClick={() => setPrimaryFilter('needs_review')}
              className={`px-2.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap ${
                primaryFilter === 'needs_review'
                  ? 'bg-white text-[#0A0A0B] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[#52525B] hover:text-[#0A0A0B]'
              }`}
            >
              Review ({needsReviewCount})
            </button>
            <button
              type="button"
              onClick={() => setPrimaryFilter('all')}
              className={`px-2.5 py-1.5 rounded-full text-[12px] font-medium transition-all whitespace-nowrap ${
                primaryFilter === 'all'
                  ? 'bg-white text-[#0A0A0B] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[#52525B] hover:text-[#0A0A0B]'
              }`}
            >
              All ({state.scopeMessages.length})
            </button>
          </div>

          <div className="relative shrink-0">
            <select
              aria-label="Filter by channel"
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value as ChannelFilter)}
              className="appearance-none pl-2.5 pr-6 py-1.5 rounded-full bg-white border border-black/[0.06] text-[12px] font-medium text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15 cursor-pointer shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
            >
              <option value="all">Channels</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Gmail">Gmail</option>
              <option value="Slack">Slack</option>
            </select>
            <ChevronDown
              className="w-3 h-3 text-[#52525B] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Queue List */}
        <div className="flex-1 overflow-y-auto pr-0.5 flex flex-col gap-1.5 min-h-0">
          {filteredMessages.length === 0 ? (
            <div className="rounded-[14px] bg-white/70 p-6 text-center text-[13px] text-[#52525B]">
              No messages match this filter.
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isSelected = selected?.id === msg.id;
              const isApproved = msg.status === 'approved_sent';
              const isGoodwill = msg.status === 'absorbed_goodwill';
              const isDismissed = msg.status === 'dismissed_in_scope';
              const isOut =
                msg.classification === 'OUT_OF_SCOPE' && msg.status === 'pending';
              const isStalled =
                msg.classification === 'CLIENT_STALLED' && msg.status === 'pending';

              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setSelectedScopeId(msg.id)}
                  style={
                    isSelected
                      ? {
                          boxShadow:
                            'inset 2.5px 0 0 #0A0A0B, 0 4px 14px rgba(0,0,0,0.06)',
                        }
                      : undefined
                  }
                  className={`w-full text-left px-3.5 py-3 rounded-[14px] flex flex-col gap-1.5 transition-all duration-150 shrink-0 ${
                    isSelected
                      ? 'bg-white'
                      : 'bg-transparent hover:bg-white/65 border-b border-black/[0.04] rounded-none first:rounded-t-[14px] last:border-b-0'
                  }`}
                >
                  {/* Line 1: Client Name + Timestamp */}
                  <div className="flex items-baseline justify-between gap-2 w-full">
                    <span className="font-jakarta text-[14px] font-semibold tracking-[-0.015em] text-[#0A0A0B] truncate">
                      {msg.clientName}
                    </span>
                    <span className="font-mono text-[11px] text-[#8E8E93] tabular-nums shrink-0">
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Line 2: Sender · Channel + 1-line truncated preview */}
                  <div className="flex items-center gap-1.5 min-w-0 text-[12px] text-[#52525B]">
                    <span className="font-medium truncate shrink-0 max-w-[110px]">
                      {msg.senderName}
                    </span>
                    <span className="text-black/25 shrink-0" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#8E8E93] shrink-0">{msg.channel}</span>
                  </div>
                  <p className="text-[12.5px] text-[#52525B] truncate w-full leading-snug">
                    {msg.preview}
                  </p>

                  {/* Line 3: Clear Monetary Pill + Tiny Status Dot */}
                  <div className="flex items-center justify-between gap-2 pt-0.5 w-full">
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-medium">
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          isApproved
                            ? 'bg-[#15803D]'
                            : isOut
                            ? 'bg-[#B91C1C]'
                            : isGoodwill || isStalled
                            ? 'bg-[#B45309]'
                            : isDismissed
                            ? 'bg-[#8E8E93]'
                            : 'bg-[#15803D]'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          isApproved
                            ? 'text-[#15803D]'
                            : isOut
                            ? 'text-[#B91C1C]'
                            : isGoodwill || isStalled
                            ? 'text-[#B45309]'
                            : 'text-[#52525B]'
                        }
                      >
                        {isApproved
                          ? 'Quote sent'
                          : isGoodwill
                          ? 'Goodwill'
                          : isDismissed
                          ? 'Cleared'
                          : isOut
                          ? 'Out of scope'
                          : isStalled
                          ? 'Client stalled'
                          : 'In scope'}
                      </span>
                    </span>

                    {msg.quoteAmount > 0 && (
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono text-[11px] font-medium tabular-nums ${
                          isApproved
                            ? 'bg-[#F0FDF4] text-[#15803D]'
                            : isOut
                            ? 'bg-[#FEF2F2] text-[#B91C1C]'
                            : isGoodwill
                            ? 'bg-[#FFFBEB] text-[#B45309]'
                            : 'bg-[#F2F2F5] text-[#52525B]'
                        }`}
                      >
                        +${msg.quoteAmount.toLocaleString()}
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Right Unified Decision Stage */}
      {selected && (
        <section
          aria-label="Scope decision stage"
          className="flex-1 min-w-0 min-h-0 bg-white rounded-[24px] border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col overflow-hidden"
        >
          {/* Scrollable Body (Hero Verdict + 2-Column Split) */}
          <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 flex flex-col gap-5">
            {/* 1. Obsidian Verdict Hero Strip */}
            <div className="rounded-[18px] bg-[#09090B] text-[#F5F5F7] px-5 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigateToClient(selected.clientId)}
                    className="font-jakarta text-[20px] font-semibold tracking-[-0.025em] text-white hover:underline truncate"
                  >
                    {selected.clientName}
                  </button>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[#F5F5F7] text-[11.5px] font-medium whitespace-nowrap">
                    {selected.channel} ·{' '}
                    <span className="font-mono tabular-nums">
                      {selected.driftConfidence}%
                    </span>{' '}
                    match
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[12.5px] text-[#A1A1AA]">
                  <span>
                    {selected.senderName} · {selected.senderRole}
                  </span>
                  <span className="text-white/20 hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span className="hidden sm:inline text-[#71717A] text-[11.5px]">
                    Use ↑/↓ to triage
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-0.5 shrink-0">
                <span className="font-jakarta text-[26px] sm:text-[28px] font-semibold leading-none tracking-[-0.03em] text-white tabular-nums">
                  {selected.quoteAmount > 0
                    ? `$${selected.quoteAmount.toLocaleString()}`
                    : 'In Scope'}
                </span>
                {selected.status === 'approved_sent' ? (
                  <span className="font-mono text-[12px] text-[#22C55E] tabular-nums">
                    Approved · Net margin {metrics.baselineNetMarginPct.toFixed(1)}%
                  </span>
                ) : selected.status === 'absorbed_goodwill' ? (
                  <span className="font-mono text-[12px] text-[#F59E0B] tabular-nums">
                    Logged to 90-day goodwill ledger
                  </span>
                ) : selected.quoteAmount > 0 && isOutPending ? (
                  <span className="font-mono text-[12px] text-[#22C55E] tabular-nums">
                    Margin: {metrics.baselineNetMarginPct.toFixed(1)}% →{' '}
                    {projectedMarginPct.toFixed(1)}%
                  </span>
                ) : (
                  <span className="font-mono text-[12px] text-[#A1A1AA] tabular-nums">
                    No unbilled drift detected
                  </span>
                )}
              </div>
            </div>

            {/* 2. Two-Column Evidence + Composer Split */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
              {/* Left: Channel-Accurate Message + Matched SOW Proof */}
              <div className="xl:col-span-6 flex flex-col gap-4 min-w-0">
                {/* Channel-Accurate Message Rendering */}
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2 text-[12px] font-medium text-[#52525B]">
                    <span className="inline-flex items-center gap-1.5">
                      {selected.channel === 'WhatsApp' ? (
                        <MessageCircle className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                      ) : selected.channel === 'Gmail' ? (
                        <Mail className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
                      ) : (
                        <Hash className="w-3.5 h-3.5 text-[#52525B]" aria-hidden="true" />
                      )}
                      {selected.channel} Message
                    </span>
                    <span className="font-mono text-[11px] text-[#8E8E93] tabular-nums">
                      {selected.timestamp}
                    </span>
                  </div>

                  {selected.channel === 'WhatsApp' ? (
                    /* Soft WhatsApp chat bubble — NO email <address> wrapper */
                    <div className="rounded-[18px] rounded-tl-[6px] bg-[#F0F2F5] px-4 py-3.5 flex flex-col gap-1.5 max-w-[96%]">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[12.5px] font-semibold text-[#0A0A0B]">
                          {selected.senderName}
                        </span>
                        <span className="font-mono text-[10.5px] text-[#8E8E93] tabular-nums">
                          {selected.timestamp}
                        </span>
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[#0A0A0B]">
                        {selected.bodyBefore ? `${selected.bodyBefore} ` : ''}
                        <span
                          className={`rounded-[5px] px-1 py-0.5 box-decoration-clone ${
                            selected.classification === 'OUT_OF_SCOPE'
                              ? 'bg-[#FEE2E2] text-[#B91C1C]'
                              : selected.classification === 'CLIENT_STALLED'
                              ? 'bg-[#FEF3C7] text-[#B45309]'
                              : 'bg-[#DCFCE7] text-[#15803D]'
                          }`}
                        >
                          {selected.bodyHighlight}
                        </span>
                        {selected.bodyAfter ? ` ${selected.bodyAfter}` : ''}
                      </p>
                    </div>
                  ) : selected.channel === 'Gmail' ? (
                    /* Minimal Email Framing ONLY for Gmail */
                    <div className="rounded-[16px] bg-[#F2F2F5] p-4 flex flex-col gap-2.5">
                      <div className="flex flex-col gap-0.5 pb-2.5 border-b border-black/[0.06]">
                        <span className="text-[12.5px] font-medium text-[#0A0A0B] truncate">
                          From: {selected.senderName}{' '}
                          <span className="text-[#52525B] font-normal">
                            &lt;{selected.senderEmail}&gt;
                          </span>
                        </span>
                        <span className="text-[12px] text-[#52525B] truncate">
                          Subject: {selected.subject}
                        </span>
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[#0A0A0B]">
                        {selected.bodyBefore ? `${selected.bodyBefore} ` : ''}
                        <span
                          className={`rounded-[5px] px-1 py-0.5 box-decoration-clone ${
                            selected.classification === 'OUT_OF_SCOPE'
                              ? 'bg-[#FEE2E2] text-[#B91C1C]'
                              : selected.classification === 'CLIENT_STALLED'
                              ? 'bg-[#FEF3C7] text-[#B45309]'
                              : 'bg-[#DCFCE7] text-[#15803D]'
                          }`}
                        >
                          {selected.bodyHighlight}
                        </span>
                        {selected.bodyAfter ? ` ${selected.bodyAfter}` : ''}
                      </p>
                    </div>
                  ) : (
                    /* Slack Thread Framing */
                    <div className="rounded-[16px] bg-[#F2F2F5] p-4 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#0A0A0B] text-white font-jakarta text-[11px] font-semibold flex items-center justify-center shrink-0">
                        {getInitials(selected.senderName)}
                      </div>
                      <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-[13px] font-semibold text-[#0A0A0B]">
                            {selected.senderName}
                          </span>
                          <span className="font-mono text-[11px] text-[#52525B]">
                            {getChannelSlug(selected.clientName)}
                          </span>
                        </div>
                        <p className="text-[14px] leading-[1.55] text-[#0A0A0B]">
                          {selected.bodyBefore ? `${selected.bodyBefore} ` : ''}
                          <span
                            className={`rounded-[5px] px-1 py-0.5 box-decoration-clone ${
                              selected.classification === 'OUT_OF_SCOPE'
                                ? 'bg-[#FEE2E2] text-[#B91C1C]'
                                : selected.classification === 'CLIENT_STALLED'
                                ? 'bg-[#FEF3C7] text-[#B45309]'
                                : 'bg-[#DCFCE7] text-[#15803D]'
                            }`}
                          >
                            {selected.bodyHighlight}
                          </span>
                          {selected.bodyAfter ? ` ${selected.bodyAfter}` : ''}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Matched SOW Proof Card (borderless #F2F2F5 inset) */}
                <div className="rounded-[14px] bg-[#F2F2F5] p-4 flex flex-col gap-2.5 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <FileText
                        className="w-3.5 h-3.5 text-[#52525B] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11.5px] font-medium text-[#0A0A0B] truncate">
                        {selected.sowDoc} · {selected.sowClauseSection} · p.
                        {selected.sowClausePage}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToClient(selected.clientId)}
                      className="text-[12px] font-medium text-[#0A0A0B] hover:underline whitespace-nowrap shrink-0"
                    >
                      View full SOW
                    </button>
                  </div>

                  <p className="text-[13.5px] leading-[1.55] text-[#0A0A0B]">
                    {selected.sowClauseQuote}
                  </p>

                  <div className="pt-2 mt-auto border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11.5px] text-[#52525B] tabular-nums">
                      {selected.estimatedHours} hrs estimated × ${selected.hourlyRate}
                      /hr target = ${selected.quoteAmount.toLocaleString()}
                    </span>
                    {selected.aiSource && (
                      <span className="text-[11px] font-medium text-[#8E8E93]">
                        {selected.aiSource === 'live' ? 'Live Gemini' : 'Local AI'}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Right: Editable Change-Order Draft */}
              <div className="xl:col-span-6 flex flex-col gap-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-jakarta text-[14.5px] font-semibold tracking-[-0.015em] text-[#0A0A0B]">
                    Draft reply to {selected.senderName.split(' ')[0]}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F2F2F5] text-[11px] font-medium text-[#52525B] whitespace-nowrap">
                    <Lock className="w-3 h-3 text-[#8E8E93]" aria-hidden="true" />
                    Draft-only · Human approval
                  </span>
                </div>

                {/* Inline Editable Quote & Hours */}
                <div className="grid grid-cols-2 gap-3">
                  <label className="rounded-[14px] bg-[#F2F2F5] px-3.5 py-2.5 flex flex-col gap-0.5 focus-within:ring-2 focus-within:ring-black/15">
                    <span className="text-[11.5px] font-medium text-[#52525B]">
                      Quote $
                    </span>
                    <input
                      type="text"
                      disabled={selected.status !== 'pending'}
                      value={`$${selected.quoteAmount.toLocaleString()}`}
                      onChange={(e) => handleQuoteChange(e.target.value)}
                      className="w-full bg-transparent font-mono text-[16px] font-medium text-[#0A0A0B] tabular-nums focus:outline-none disabled:opacity-60"
                    />
                  </label>

                  <label className="rounded-[14px] bg-[#F2F2F5] px-3.5 py-2.5 flex flex-col gap-0.5 focus-within:ring-2 focus-within:ring-black/15">
                    <span className="text-[11.5px] font-medium text-[#52525B]">
                      Hours
                    </span>
                    <input
                      type="text"
                      disabled={selected.status !== 'pending'}
                      value={`${selected.estimatedHours}`}
                      onChange={(e) => handleHoursChange(e.target.value)}
                      className="w-full bg-transparent font-mono text-[16px] font-medium text-[#0A0A0B] tabular-nums focus:outline-none disabled:opacity-60"
                    />
                  </label>
                </div>

                {/* Tone Pills */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[11.5px] text-[#8E8E93] mr-1">Tone</span>
                  {(['Direct', 'Warm', 'Firm'] as DraftTone[]).map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      disabled={selected.status !== 'pending'}
                      onClick={() => applyTone(tone)}
                      className={`px-3 py-1 rounded-full text-[12px] font-medium transition-colors disabled:opacity-50 ${
                        activeTone === tone
                          ? 'bg-[#0A0A0B] text-white'
                          : 'bg-[#F2F2F5] text-[#52525B] hover:text-[#0A0A0B]'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>

                {/* Roomy Composer Textarea */}
                <textarea
                  aria-label="Client-safe reply draft"
                  disabled={selected.status !== 'pending'}
                  value={selected.draftReply}
                  onChange={(e) =>
                    updateScopeDraft(selected.id, { draftReply: e.target.value })
                  }
                  className="flex-1 min-h-[168px] w-full rounded-[14px] bg-white border border-black/10 p-3.5 text-[14px] leading-[1.6] text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15 focus:border-black/25 disabled:bg-[#F5F5F7] disabled:text-[#52525B] resize-none"
                />
              </div>
            </div>
          </div>

          {/* First-time user gentle hint */}
          {!state.onboarding.completedSteps.reviewedScope &&
            selected.status === 'pending' && (
              <div className="shrink-0 px-5 sm:px-6 py-2 bg-[#F0FDF4] border-t border-[#15803D]/15 text-[12.5px] text-[#15803D] flex items-center justify-between gap-2">
                <span>
                  <strong className="font-semibold">Try your main feature:</strong>{' '}
                  This request breaks {selected.sowDoc} ({selected.sowClauseSection}). Review the draft above and click{' '}
                  <strong className="font-semibold">Approve &amp; Send Quote</strong>.
                </span>
              </div>
            )}

          {/* 3. Sticky Bottom Action Bar (always visible without scrolling) */}
          <div className="shrink-0 px-5 sm:px-6 py-3.5 border-t border-black/[0.06] bg-white flex flex-wrap items-center justify-between gap-3">
            {selected.status === 'approved_sent' ? (
              <div className="w-full flex items-center justify-center gap-2 py-1 text-[13.5px] font-medium text-[#15803D]">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>
                  Quote sent via {selected.channel} (${selected.quoteAmount.toLocaleString()})
                </span>
              </div>
            ) : selected.status === 'absorbed_goodwill' ? (
              <div className="w-full text-center py-1 text-[13.5px] font-medium text-[#B45309]">
                Absorbed as goodwill · Logged ${selected.quoteAmount.toLocaleString()} to 90-day ledger
              </div>
            ) : selected.status === 'dismissed_in_scope' ? (
              <div className="w-full text-center py-1 text-[13.5px] font-medium text-[#52525B]">
                Cleared as in scope
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="px-3.5 py-2 rounded-full text-[13px] font-medium text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F2F2F5] transition-colors whitespace-nowrap"
                  >
                    Dismiss as in scope
                  </button>
                  <button
                    type="button"
                    title={`Logs $${selected.quoteAmount.toLocaleString()} to the 90-day goodwill ledger`}
                    onClick={handleGoodwill}
                    className="px-4 py-2 rounded-full bg-white border border-black/10 text-[13px] font-medium text-[#0A0A0B] hover:bg-[#F2F2F5] transition-colors whitespace-nowrap"
                  >
                    Absorb as goodwill
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleApprove}
                  className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-[#0A0A0B] text-white text-[13.5px] font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap"
                >
                  <span>Approve &amp; Send Quote</span>
                  <span className="font-mono text-[11px] text-white/60 hidden sm:inline">
                    ⌘↵
                  </span>
                </button>
              </>
            )}
          </div>
        </section>
      )}
    </main>
  );
};
