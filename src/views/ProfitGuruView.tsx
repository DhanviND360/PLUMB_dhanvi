import React from 'react';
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
import { TARGET_HOURLY_RATE } from '../lib/metrics';
import { getClientEconomics, usePlumb } from '../store/PlumbContext';

export const ProfitGuruView: React.FC = () => {
  const { state, metrics, navigateToClient } = usePlumb();

  const chartData = [...state.clients]
    .map((c) => {
      const recovered = state.scopeMessages
        .filter((m) => m.clientId === c.id && m.status === 'approved_sent')
        .reduce((s, m) => s + m.quoteAmount, 0);
      const econ = getClientEconomics(c, recovered);
      const effRate = Math.round(econ.adjustedFee / Math.max(c.reconstructedHours, 1));
      return {
        id: c.id,
        name: c.name,
        effRate,
        marginPct: econ.adjustedMarginPct,
        fee: econ.adjustedFee,
        color: effRate >= 120 ? '#15803D' : effRate >= 70 ? '#B45309' : '#B91C1C',
      };
    })
    .sort((a, b) => b.effRate - a.effRate);

  const goodwillByClient = [...state.clients]
    .filter((c) => c.goodwill90d > 0)
    .sort((a, b) => b.goodwill90d - a.goodwill90d);

  const kestrel = state.clients.find((c) => c.id === 'kestrel-labs');
  const verve = state.clients.find((c) => c.id === 'verve-health');

  return (
    <main className="flex-1 p-4 sm:p-6 flex flex-col gap-6 max-w-[1200px] w-full mx-auto">
      {/* Top 2-Column Data Row (60% / 40%) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left (7 cols): Recharts Horizontal Effective Hourly Rate Bar Chart */}
        <article className="lg:col-span-7 bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Effective Hourly Rate vs. Target
              </h2>
              <p className="font-body text-body-sm text-muted">
                Net retainer fee divided by passively reconstructed delivery hours
              </p>
            </div>
            <span className="font-mono text-mono-xs text-muted border border-border px-2 py-1 rounded-sm shrink-0">
              Target ${TARGET_HOURLY_RATE}/hr
            </span>
          </div>

          <div className="w-full h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 8, right: 28, left: 10, bottom: 8 }}
              >
                <XAxis
                  type="number"
                  domain={[0, 175]}
                  tickFormatter={(v) => `$${v}`}
                  tick={{ fill: '#6B6B66', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  axisLine={{ stroke: '#E5E5E0' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={118}
                  tick={{ fill: '#111110', fontSize: 12, fontWeight: 500 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: '#F4F4F1' }}
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const row = payload[0].payload as (typeof chartData)[number];
                    return (
                      <div className="bg-surface border border-border rounded-lg px-3 py-2 shadow-sm">
                        <p className="font-title text-title-sm text-on-surface">
                          {row.name}
                        </p>
                        <p className="font-mono text-mono-xs text-muted tabular-nums mt-0.5">
                          ${row.effRate}/hr · {row.marginPct.toFixed(1)}% gross margin
                        </p>
                      </div>
                    );
                  }}
                />
                <ReferenceLine
                  x={TARGET_HOURLY_RATE}
                  stroke="#111110"
                  strokeDasharray="4 4"
                  label={{
                    value: `$${TARGET_HOURLY_RATE}/hr`,
                    position: 'top',
                    fill: '#111110',
                    fontSize: 10,
                    fontFamily: 'JetBrains Mono',
                  }}
                />
                <Bar
                  dataKey="effRate"
                  radius={[0, 4, 4, 0]}
                  barSize={22}
                  onClick={(data) => {
                    if (data && data.id) navigateToClient(String(data.id));
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.id} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        {/* Right (5 cols): 90-Day Unbilled Goodwill Ledger Summary */}
        <article className="lg:col-span-5 bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              90-Day Unbilled Goodwill Ledger
            </h2>
            <p className="font-mono text-mono-lg text-bleeding tabular-nums mt-2">
              ${metrics.totalGoodwill90d.toLocaleString()}
            </p>
            <p className="font-body text-body-sm text-muted mt-1">
              Absorbed favors across {state.goodwillLedger.length} entries · Never billed
            </p>
          </div>

          <div className="flex flex-col gap-3.5 pt-4 border-t border-border">
            {goodwillByClient.map((client, idx) => {
              const share = Math.round(
                (client.goodwill90d / Math.max(metrics.totalGoodwill90d, 1)) * 100
              );
              const color =
                idx === 0 ? 'bg-bleeding' : idx === 1 ? 'bg-watch' : 'bg-muted';
              return (
                <div key={client.id} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between font-body text-body-sm">
                    <button
                      type="button"
                      onClick={() => navigateToClient(client.id)}
                      className="text-on-surface font-medium hover:underline"
                    >
                      {client.name}
                    </button>
                    <span className="font-mono text-mono-sm text-on-surface tabular-nums">
                      ${client.goodwill90d.toLocaleString()}
                    </span>
                  </div>
                  <div className="h-2 bg-surface-inset rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${color}`}
                      style={{ width: `${share}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* Middle Section: Passive Effort Reconstruction Table */}
      <section className="bg-surface border border-border rounded-lg overflow-hidden">
        <header className="px-5 py-4 border-b border-border flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Passive Effort Reconstruction (Zero Timesheets)
            </h2>
            <p className="font-mono text-mono-xs text-muted mt-0.5">
              figma_edit × 1.2 + drive_rev × 0.6 + git_cluster × 1.5 + email × 0.25 + slack/wa × 0.15
            </p>
          </div>
          <span className="font-mono text-mono-xs text-muted">
            Blended cost @ $55/hr
          </span>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background">
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-muted whitespace-nowrap">
                  Client
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap">
                  Figma Edits
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap">
                  Drive Revisions
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap">
                  Git Commits
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap">
                  Emails / WA+Slack
                </th>
                <th scope="col" className="px-3 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap">
                  Reconstructed Hrs
                </th>
                <th scope="col" className="px-4 py-3 font-label text-label-sm text-muted text-right whitespace-nowrap">
                  Labor Cost (@ $55/hr)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {state.clients.map((client) => {
                const laborCost = Math.round(client.reconstructedHours * 55);
                const hrsColor =
                  client.reconstructedHours >= 180
                    ? 'text-bleeding'
                    : client.reconstructedHours >= 120
                    ? 'text-watch'
                    : 'text-healthy';
                return (
                  <tr
                    key={client.id}
                    onClick={() => navigateToClient(client.id)}
                    className="hover:bg-surface-inset transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3 font-title text-title-sm text-on-surface whitespace-nowrap">
                      {client.name}
                    </td>
                    <td className="px-3 py-3 font-mono text-mono-sm text-on-surface text-right tabular-nums">
                      {client.figmaEdits}
                    </td>
                    <td className="px-3 py-3 font-mono text-mono-sm text-on-surface text-right tabular-nums">
                      {client.driveRevisions}
                    </td>
                    <td className="px-3 py-3 font-mono text-mono-sm text-on-surface text-right tabular-nums">
                      {client.gitCommits}
                    </td>
                    <td className="px-3 py-3 font-mono text-mono-sm text-on-surface text-right tabular-nums">
                      {client.emailThreads} / {client.slackWaExchanges}
                    </td>
                    <td
                      className={`px-3 py-3 font-mono text-mono-sm text-right tabular-nums whitespace-nowrap ${hrsColor}`}
                    >
                      {client.reconstructedHours.toFixed(1)} hrs
                    </td>
                    <td className="px-4 py-3 font-mono text-mono-sm text-on-surface text-right tabular-nums whitespace-nowrap">
                      ${laborCost.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Unbilled Goodwill Entries */}
      <section className="bg-surface border border-border rounded-lg overflow-hidden">
        <header className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Unbilled Goodwill Entries (Last 90 Days)
            </h2>
            <p className="font-body text-body-sm text-muted">
              Every absorbed favor logged with source channel to arm renewal repricing
            </p>
          </div>
          <span className="font-mono text-mono-sm text-bleeding tabular-nums">
            Total: ${metrics.totalGoodwill90d.toLocaleString()}
          </span>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-background">
                <th className="px-4 py-2.5 font-label text-label-sm text-muted whitespace-nowrap">Date</th>
                <th className="px-3 py-2.5 font-label text-label-sm text-muted whitespace-nowrap">Client</th>
                <th className="px-3 py-2.5 font-label text-label-sm text-muted whitespace-nowrap">Absorbed Favor</th>
                <th className="px-3 py-2.5 font-label text-label-sm text-muted whitespace-nowrap">Channel</th>
                <th className="px-3 py-2.5 font-label text-label-sm text-muted text-right whitespace-nowrap">Hrs</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-muted text-right whitespace-nowrap">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {state.goodwillLedger.map((entry) => (
                <tr key={entry.id} className="hover:bg-surface-inset transition-colors">
                  <td className="px-4 py-3 font-mono text-mono-xs text-muted whitespace-nowrap tabular-nums">
                    {entry.date}
                  </td>
                  <td className="px-3 py-3 font-title text-title-sm text-on-surface whitespace-nowrap">
                    {entry.clientName}
                  </td>
                  <td className="px-3 py-3 font-body text-body-sm text-on-surface">
                    {entry.description}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded-full bg-surface-inset border border-border font-label text-label-sm text-muted">
                      {entry.sourceChannel}
                    </span>
                  </td>
                  <td className="px-3 py-3 font-mono text-mono-sm text-muted text-right tabular-nums whitespace-nowrap">
                    {entry.hours} hrs
                  </td>
                  <td className="px-4 py-3 font-mono text-mono-sm text-bleeding text-right tabular-nums whitespace-nowrap">
                    ${entry.dollarValue.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Section: 60-90 Day Renewal & Repricing Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        {kestrel && (
          <article className="bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-title text-title-sm text-on-surface">
                  {kestrel.name} · Renewal in {kestrel.renewalDays} days
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-bleeding-bg text-bleeding border border-bleeding-border font-mono text-mono-xs">
                  REPRICE REQUIRED
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface">
                {kestrel.renewalRecommendation}
              </p>
              <p className="font-mono text-mono-xs text-muted tabular-nums">
                Evidence: ${kestrel.goodwill90d.toLocaleString()} absorbed value across 90 days
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => navigateToClient(kestrel.id)}
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-btn bg-primary text-on-primary font-label text-label-md hover:opacity-90 transition-opacity"
              >
                Open Draft Renewal Memo
              </button>
            </div>
          </article>
        )}

        {verve && (
          <article className="bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4 h-full">
            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-title text-title-sm text-on-surface">
                  {verve.name} · Renewal in {verve.renewalDays} days
                </h3>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-healthy-bg text-healthy border border-healthy-border font-mono text-mono-xs">
                  EXPANSION READY
                </span>
              </div>
              <p className="font-body text-body-md text-on-surface">
                {verve.renewalRecommendation}
              </p>
              <p className="font-mono text-mono-xs text-muted tabular-nums">
                {verve.renewalEvidence}
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => navigateToClient(verve.id)}
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-btn bg-surface text-on-surface border border-border font-label text-label-md hover:bg-surface-inset transition-colors"
              >
                Open Expansion Email
              </button>
            </div>
          </article>
        )}
      </section>
    </main>
  );
};
