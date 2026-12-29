import React, { useEffect, useState } from 'react';
import { Copy, Loader2, Upload, X } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { getClientEconomics, usePlumb } from '../store/PlumbContext';

type DossierTab = 'overview' | 'clauses' | 'timeline' | 'renewal';

export const ClientDossierView: React.FC = () => {
  const {
    state,
    isBusy,
    setSelectedClientId,
    updateClientMemo,
    parseAndAddClientSow,
    pushToast,
  } = usePlumb();

  const [tab, setTab] = useState<DossierTab>('overview');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [docName, setDocName] = useState('');
  const [rawSowText, setRawSowText] = useState('');

  const client =
    state.clients.find((c) => c.id === state.selectedClientId) ||
    state.clients[0];

  const [memoDraft, setMemoDraft] = useState(client.renewalMemo);
  useEffect(() => {
    setMemoDraft(client.renewalMemo);
  }, [client.id, client.renewalMemo]);

  const recoveredUsd = state.scopeMessages
    .filter((m) => m.clientId === client.id && m.status === 'approved_sent')
    .reduce((s, m) => s + m.quoteAmount, 0);
  const pendingCoUsd = state.scopeMessages
    .filter(
      (m) =>
        m.clientId === client.id &&
        m.classification === 'OUT_OF_SCOPE' &&
        m.status === 'pending'
    )
    .reduce((s, m) => s + m.quoteAmount, 0);

  const econ = getClientEconomics(client, recoveredUsd);
  const projectedWithCoFee = econ.adjustedFee + pendingCoUsd;
  const projectedWithCoProfit = projectedWithCoFee - econ.laborCost;
  const projectedWithCoMarginPct =
    (projectedWithCoProfit / Math.max(projectedWithCoFee, 1)) * 100;

  const waterfallData = [
    { label: 'Base Fee', value: client.fee, fill: '#111110' },
    { label: 'Approved CO', value: recoveredUsd, fill: '#15803D' },
    { label: 'Passive Cost', value: -econ.laborCost, fill: '#B91C1C' },
    { label: 'Pending Creep', value: pendingCoUsd, fill: '#B45309' },
    {
      label: 'Net Profit',
      value: econ.adjustedProfit,
      fill: econ.adjustedProfit >= 0 ? '#15803D' : '#B91C1C',
    },
  ];

  const statusTone =
    econ.adjustedMarginPct < 0
      ? {
          label: `Bleeding (${econ.adjustedMarginPct.toFixed(1)}% margin)`,
          pill: 'bg-bleeding-bg text-bleeding border-bleeding-border',
          dot: 'bg-bleeding',
        }
      : econ.adjustedMarginPct < 30
      ? {
          label: `At Risk (${econ.adjustedMarginPct.toFixed(1)}% margin)`,
          pill: 'bg-watch-bg text-watch border-watch-border',
          dot: 'bg-watch',
        }
      : econ.adjustedMarginPct < 50
      ? {
          label: `Watch (${econ.adjustedMarginPct.toFixed(1)}% margin)`,
          pill: 'bg-watch-bg text-watch border-watch-border',
          dot: 'bg-watch',
        }
      : {
          label: `Healthy (${econ.adjustedMarginPct.toFixed(1)}% margin)`,
          pill: 'bg-healthy-bg text-healthy border-healthy-border',
          dot: 'bg-healthy',
        };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setDocName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.trim().length > 0) {
        setRawSowText(reader.result.slice(0, 12000));
      }
    };
    reader.readAsText(file);
  };

  const handleParseSow = async (e: React.FormEvent) => {
    e.preventDefault();
    const content =
      rawSowText.trim() ||
      'Additional rush turnarounds under 24 hours incur a 1.5x sprint multiplier billed via change order.\nLocalized German/EU landing pages and promo videos are excluded from base retainer at $130/hr.';
    await parseAndAddClientSow(
      client.id,
      docName.trim() || `${client.name.replace(/\s+/g, '_')}_Addendum_2027.pdf`,
      content
    );
    setDocName('');
    setRawSowText('');
    setUploadOpen(false);
    setTab('clauses');
  };

  const handleCopyMemo = async () => {
    try {
      await navigator.clipboard.writeText(memoDraft);
      pushToast('Renewal memo copied to clipboard.', 'healthy');
    } catch {
      pushToast('Draft saved locally (clipboard unavailable).');
    }
  };

  return (
    <main className="flex-1 p-4 sm:p-6 flex flex-col gap-6 max-w-[1200px] w-full mx-auto">
      {/* Compact Client Switcher Strip */}
      <div className="flex flex-wrap items-center gap-1.5 pb-1">
        {state.clients.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedClientId(c.id)}
            className={`px-3 py-1 rounded-btn font-label text-label-sm transition-colors whitespace-nowrap ${
              c.id === client.id
                ? 'bg-primary text-on-primary'
                : 'bg-surface text-muted border border-border hover:bg-surface-inset hover:text-on-surface'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Dossier Header */}
      <section className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-display-lg-mobile text-on-surface">
              {client.name}
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border font-mono text-mono-xs tabular-nums ${statusTone.pill}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusTone.dot}`} />
              {statusTone.label}
            </span>
          </div>
          <p className="font-mono text-mono-sm text-muted tabular-nums">
            {client.retainerType} · ${econ.adjustedFee.toLocaleString()}/mo ·{' '}
            {client.contractedHours}h contracted / {client.reconstructedHours}h passive · Renewal in{' '}
            {client.renewalDays} days
          </p>
        </div>
        <button
          type="button"
          onClick={() => setUploadOpen(true)}
          className="px-4 py-2 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity whitespace-nowrap"
        >
          Upload / Parse New SOW
        </button>
      </section>

      {/* Horizontal Tabs */}
      <div
        role="tablist"
        aria-label="Client dossier sections"
        className="flex items-center gap-6 border-b border-border overflow-x-auto"
      >
        {(
          [
            { id: 'overview', label: 'Margin Waterfall' },
            { id: 'clauses', label: `SOW Clauses (${client.clauses.length})` },
            { id: 'timeline', label: 'Drift & Artifact Timeline' },
            { id: 'renewal', label: 'Renewal Playbook' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`pb-3 border-b-2 font-label text-label-md whitespace-nowrap transition-colors ${
              tab === t.id
                ? 'border-primary text-on-surface font-semibold'
                : 'border-transparent text-muted hover:text-on-surface'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab === 'overview' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left (7 cols): Recharts Margin Waterfall */}
          <article className="lg:col-span-7 bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Monthly Margin Waterfall
                </h3>
                <p className="font-body text-body-sm text-muted">
                  Fee → Approved Extras → Passive Cost → Pending Creep → Net Profit
                </p>
              </div>
              <span className="font-mono text-mono-xs text-muted">Dec 2026</span>
            </div>

            <div className="w-full h-[270px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={waterfallData}
                  margin={{ top: 14, right: 16, left: 6, bottom: 8 }}
                >
                  <XAxis
                    dataKey="label"
                    tick={{ fill: '#6B6B66', fontSize: 11 }}
                    axisLine={{ stroke: '#E5E5E0' }}
                    tickLine={false}
                  />
                  <YAxis
                    tickFormatter={(v) =>
                      v < 0 ? `-$${Math.abs(v / 1000).toFixed(0)}k` : `$${(v / 1000).toFixed(0)}k`
                    }
                    tick={{ fill: '#6B6B66', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <ReferenceLine y={0} stroke="#111110" strokeWidth={1} />
                  <Tooltip
                    cursor={{ fill: '#F4F4F1' }}
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const item = payload[0].payload as (typeof waterfallData)[number];
                      return (
                        <div className="bg-surface border border-border rounded-lg px-3 py-2 shadow-sm">
                          <p className="font-title text-title-sm text-on-surface">
                            {item.label}
                          </p>
                          <p className="font-mono text-mono-xs text-muted tabular-nums">
                            {item.value < 0
                              ? `-$${Math.abs(item.value).toLocaleString()}`
                              : `$${item.value.toLocaleString()}`}
                          </p>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={46}>
                    {waterfallData.map((entry) => (
                      <Cell key={entry.label} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-healthy-bg border border-healthy-border rounded-lg p-3.5">
              <p className="font-body text-body-sm text-on-surface">
                {pendingCoUsd > 0 ? (
                  <>
                    Approving{' '}
                    <span className="font-mono font-medium">
                      +${pendingCoUsd.toLocaleString()}
                    </span>{' '}
                    in flagged change orders shifts net margin from{' '}
                    <span
                      className={`font-mono ${
                        econ.adjustedMarginPct < 0 ? 'text-bleeding' : 'text-on-surface'
                      }`}
                    >
                      {econ.adjustedMarginPct.toFixed(1)}%
                    </span>{' '}
                    to{' '}
                    <span className="font-mono text-healthy font-medium">
                      +{projectedWithCoMarginPct.toFixed(1)}%
                    </span>
                    .
                  </>
                ) : (
                  <>
                    All pending change orders are cleared. Current net margin is{' '}
                    <span className="font-mono text-healthy font-medium">
                      {econ.adjustedMarginPct.toFixed(1)}%
                    </span>
                    .
                  </>
                )}
              </p>
            </div>
          </article>

          {/* Right (5 cols): Signed SOW Quick Clauses */}
          <article className="lg:col-span-5 bg-surface border border-border rounded-lg overflow-hidden">
            <header className="px-5 py-4 border-b border-border">
              <h3 className="font-headline text-headline-md text-on-surface">
                Signed SOW Quick Clauses
              </h3>
              <p className="font-mono text-mono-xs text-muted mt-0.5">
                {client.sowDocument}
              </p>
            </header>

            <div className="divide-y divide-border">
              {client.clauses.map((cl) => (
                <div
                  key={cl.id}
                  className={`p-4 flex flex-col gap-1 ${
                    cl.status === 'Triggered' ? 'bg-bleeding-bg/40' : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-mono-xs ${
                        cl.status === 'Triggered'
                          ? 'text-on-surface font-medium'
                          : 'text-muted'
                      }`}
                    >
                      {cl.section} · Page {cl.page}
                    </span>
                    {cl.status === 'Triggered' ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-bleeding-bg text-bleeding border border-bleeding-border font-label text-label-sm">
                        Triggered
                      </span>
                    ) : (
                      <span className="font-label text-label-sm text-muted">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-sm text-on-surface leading-snug">
                    {cl.summary}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>
      )}

      {tab === 'clauses' && (
        <section className="bg-surface border border-border rounded-lg overflow-hidden divide-y divide-border">
          {client.clauses.map((cl) => (
            <div key={cl.id} className="p-5 flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-mono-sm text-on-surface font-medium">
                  {client.sowDocument} · {cl.section} · Page {cl.page}
                </span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-label text-label-sm ${
                    cl.status === 'Triggered'
                      ? 'bg-bleeding-bg text-bleeding border-bleeding-border'
                      : 'bg-surface-inset text-muted border-border'
                  }`}
                >
                  {cl.status}
                </span>
              </div>
              <p className="font-title text-title-sm text-on-surface">
                {cl.title} — {cl.summary}
              </p>
              <blockquote className="bg-surface-inset border border-border rounded-lg p-3.5 font-body text-body-sm text-on-surface leading-relaxed">
                “{cl.verbatim}”
              </blockquote>
              {cl.excludedItems.length > 0 && (
                <p className="font-mono text-mono-xs text-muted">
                  Exclusions: {cl.excludedItems.join(', ')}
                </p>
              )}
            </div>
          ))}
        </section>
      )}

      {tab === 'timeline' && (
        <section className="bg-surface border border-border rounded-lg p-6">
          <h3 className="font-headline text-headline-md text-on-surface mb-4">
            Drift &amp; Passive Artifact Timeline
          </h3>
          <div className="flex flex-col gap-4 border-l border-border pl-4 ml-1">
            {client.timeline.map((evt) => (
              <div key={evt.id} className="flex flex-col gap-0.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`font-mono text-mono-xs tabular-nums ${
                      evt.tone === 'bleeding'
                        ? 'text-bleeding'
                        : evt.tone === 'watch'
                        ? 'text-watch'
                        : evt.tone === 'healthy'
                        ? 'text-healthy'
                        : 'text-muted'
                    }`}
                  >
                    {evt.timestamp}
                  </span>
                  <span className="text-border">·</span>
                  <span className="font-mono text-mono-xs text-muted">
                    {evt.source}
                  </span>
                </div>
                <p className="font-title text-title-sm text-on-surface">
                  {evt.title}
                </p>
                <p className="font-body text-body-sm text-muted">
                  {evt.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {tab === 'renewal' && (
        <section className="bg-surface border border-border rounded-lg p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-headline text-headline-md text-on-surface">
                Renewal Playbook &amp; Draft Memo
              </h3>
              <p className="font-body text-body-sm text-muted">
                {client.renewalEvidence}
              </p>
            </div>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-mono text-mono-xs ${
                client.renewalBadge === 'REPRICE REQUIRED'
                  ? 'bg-bleeding-bg text-bleeding border-bleeding-border'
                  : client.renewalBadge === 'EXPANSION READY'
                  ? 'bg-healthy-bg text-healthy border-healthy-border'
                  : 'bg-surface-inset text-muted border-border'
              }`}
            >
              {client.renewalBadge}
            </span>
          </div>

          <textarea
            rows={12}
            value={memoDraft}
            onChange={(e) => setMemoDraft(e.target.value)}
            className="w-full rounded-btn border border-border bg-background p-4 font-body text-body-sm text-on-surface leading-relaxed focus:border-primary focus:outline-none"
          />

          <div className="flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={handleCopyMemo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-btn border border-border font-label text-label-md text-on-surface hover:bg-surface-inset"
            >
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              Copy Memo
            </button>
            <button
              type="button"
              onClick={() => updateClientMemo(client.id, memoDraft)}
              className="px-4 py-2 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90"
            >
              Save Renewal Draft
            </button>
          </div>
        </section>
      )}

      {/* Upload / Parse New SOW Modal */}
      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 bg-on-background/35 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget && !isBusy.sow) setUploadOpen(false);
          }}
        >
          <form
            onSubmit={handleParseSow}
            className="bg-surface border border-border rounded-lg w-full max-w-lg p-6 flex flex-col gap-4 shadow-lg"
          >
            <div className="flex items-start justify-between border-b border-border pb-3">
              <div>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Upload / Parse New SOW — {client.name}
                </h3>
                <p className="font-body text-body-sm text-muted mt-0.5">
                  Powered by /api/parse-sow. Paste clauses or pick a .txt/.pdf file.
                </p>
              </div>
              <button
                type="button"
                disabled={isBusy.sow}
                onClick={() => setUploadOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-btn border border-border flex items-center justify-center text-muted hover:text-on-surface hover:bg-surface-inset"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="flex items-center justify-center gap-2 border border-dashed border-border rounded-lg p-3 bg-surface-inset hover:bg-border/40 cursor-pointer transition-colors">
              <Upload className="w-4 h-4 text-muted" aria-hidden="true" />
              <span className="font-label text-label-sm text-on-surface">
                {docName ? `Loaded: ${docName}` : 'Choose .txt or SOW text file'}
              </span>
              <input
                type="file"
                accept=".txt,.md,.pdf"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-muted">
                Document Name
              </span>
              <input
                type="text"
                value={docName}
                onChange={(e) => setDocName(e.target.value)}
                placeholder={`${client.name.replace(/\s+/g, '_')}_SOW_Addendum.pdf`}
                className="rounded-btn border border-border bg-background px-3 py-2 font-mono text-mono-sm text-on-surface focus:border-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-muted">
                Clause Text (one per line)
              </span>
              <textarea
                rows={5}
                value={rawSowText}
                onChange={(e) => setRawSowText(e.target.value)}
                placeholder="Rush deliverables under 48h incur a 1.5x fee via written change order.&#10;German localization and extra promo videos excluded from base retainer at $130/hr."
                className="rounded-btn border border-border bg-background p-3 font-body text-body-sm text-on-surface leading-relaxed focus:border-primary focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
              <button
                type="button"
                disabled={isBusy.sow}
                onClick={() => setUploadOpen(false)}
                className="px-3.5 py-2 rounded-btn border border-border font-label text-label-md text-muted hover:text-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isBusy.sow}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90 disabled:opacity-65"
              >
                {isBusy.sow && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isBusy.sow ? 'Parsing...' : 'Parse & Index Clauses'}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
};
