import type { z } from 'zod';
import {
  AnalyzeMessageRequestSchema,
  AnalyzeMessageResponseSchema,
  GenerateOutreachRequestSchema,
  GenerateOutreachResponseSchema,
  GuruBriefRequestSchema,
  GuruBriefResponseSchema,
  ParseSowRequestSchema,
  ParseSowResponseSchema,
  ResolveCheckInRequestSchema,
  ResolveCheckInResponseSchema,
} from './schemas.ts';

type AnalyzeReq = z.infer<typeof AnalyzeMessageRequestSchema>;
type AnalyzeRes = z.infer<typeof AnalyzeMessageResponseSchema>;
type ParseSowReq = z.infer<typeof ParseSowRequestSchema>;
type ParseSowRes = z.infer<typeof ParseSowResponseSchema>;
type GuruReq = z.infer<typeof GuruBriefRequestSchema>;
type GuruRes = z.infer<typeof GuruBriefResponseSchema>;
type ResolveReq = z.infer<typeof ResolveCheckInRequestSchema>;
type ResolveRes = z.infer<typeof ResolveCheckInResponseSchema>;
type OutreachReq = z.infer<typeof GenerateOutreachRequestSchema>;
type OutreachRes = z.infer<typeof GenerateOutreachResponseSchema>;

export function fallbackAnalyzeMessage(input: AnalyzeReq): AnalyzeRes {
  const lower = input.body.toLowerCase();

  let matchedClause = input.clauses[0];
  let bestScore = -1;
  for (const clause of input.clauses) {
    const kwHits = clause.keywords.reduce(
      (acc, kw) => (lower.includes(kw.toLowerCase()) ? acc + 1 : acc),
      0
    );
    const exclHits = clause.excludedItems.reduce(
      (acc, item) => (lower.includes(item.toLowerCase()) ? acc + 1.5 : acc),
      0
    );
    const score = kwHits + exclHits + (clause.status === 'Triggered' ? 0.25 : 0);
    if (score > bestScore) {
      bestScore = score;
      matchedClause = clause;
    }
  }

  const outOfScopeKeywords = [
    'extra',
    'additional',
    'also',
    'german',
    'localiz',
    'translat',
    'promo video',
    'video',
    'microsite',
    'landing page',
    'webhook',
    'hubspot',
    'salesforce',
    'integration',
    'rush',
    'variant',
    'ugc',
    'reel',
    'deck',
    'overhaul',
    'redesign',
    'spin up',
    'bonus',
    'waitlist',
  ];
  const driftHits = outOfScopeKeywords.reduce(
    (acc, kw) => (lower.includes(kw) ? acc + 1 : acc),
    0
  );

  const isStalled =
    lower.includes('waiting on') ||
    lower.includes('legal team') ||
    lower.includes('still waiting') ||
    lower.includes('haven’t heard');

  const isOutOfScope = !isStalled && (driftHits >= 1 || bestScore >= 1.5);
  const classification = isStalled
    ? 'CLIENT_STALLED'
    : isOutOfScope
    ? 'OUT_OF_SCOPE'
    : 'IN_SCOPE';

  const hasMultiAsset =
    (lower.includes('page') || lower.includes('microsite')) &&
    (lower.includes('video') || lower.includes('deck') || lower.includes('webhook'));

  const estimatedHours = isOutOfScope
    ? hasMultiAsset
      ? 18.5
      : Math.min(26, Math.max(8, 7 + driftHits * 3))
    : isStalled
    ? 0
    : 2;

  const suggestedFee = isOutOfScope
    ? hasMultiAsset
      ? 2400
      : Math.max(
          input.autoFlagThresholdUsd,
          Math.round((estimatedHours * 130) / 100) * 100
        )
    : 0;

  const confidence = isOutOfScope
    ? Math.min(98, 82 + driftHits * 4)
    : isStalled
    ? 19
    : 12;

  const firstName = input.contactName.split(' ')[0] || 'there';
  const sectionLabel = matchedClause.section.startsWith('Section')
    ? matchedClause.section
    : `Section ${matchedClause.section.replace('§', '')}`;

  const quoteReason = isOutOfScope
    ? `Request adds uncontracted deliverable work outside ${input.sowDocument} (${sectionLabel}). Scoped at ${estimatedHours} hrs × $130/hr target rate.`
    : isStalled
    ? `Client-side dependency delay logged; SLA clock paused per ${sectionLabel}.`
    : `Request matches active retainer inclusions in ${sectionLabel}.`;

  const draftReply = isOutOfScope
    ? `Hi ${firstName},\n\nHappy to jump on this for your team. Because this sits outside our signed retainer inclusions (${input.sowDocument}, ${sectionLabel}), we've scoped it as a fixed $${suggestedFee.toLocaleString()} change order (${estimatedHours} hrs).\n\nReply "approved" and we'll slot this into the sprint immediately.\n\nBest,\nNorthstar Creative`
    : isStalled
    ? `Hi ${firstName},\n\nThanks for the heads-up — we've paused the SLA timer on our side per ${sectionLabel} so your launch timeline stays protected. Send over the green light whenever your team is ready.\n\nBest,\nNorthstar Creative`
    : `Hi ${firstName},\n\nGot it — confirmed within your current agreement (${sectionLabel}). Our team will fold this into this week's sprint.\n\nBest,\nNorthstar Creative`;

  return {
    classification,
    matchedClauseId: matchedClause.id,
    matchedClauseSection: sectionLabel,
    matchedClausePage: matchedClause.page,
    matchedClauseQuote: `“${matchedClause.verbatim}”`,
    driftConfidence: confidence,
    quoteReason,
    estimatedHours,
    suggestedFee,
    draftReply,
    aiSource: 'fallback',
  };
}

export function fallbackParseSow(input: ParseSowReq): ParseSowRes {
  const lines = input.rawText
    .split(/\n+/)
    .map((l) => l.trim().replace(/^[-*•\d.]+\s*/, ''))
    .filter((l) => l.length > 10);

  const sourceLines =
    lines.length > 0
      ? lines
      : [
          'Additional landing pages, localization, or promo videos beyond contracted deliverables are billed separately at $130/hr.',
          'Revision rounds beyond two (2) cycles require written change-order approval prior to execution.',
        ];

  const clauses = sourceLines.slice(0, 8).map((line, idx) => {
    const words = line
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 4)
      .slice(0, 6);
    const hasExclusion =
      /exclude|extra|additional|separate|not included|beyond|rush|overage|multiplier/i.test(
        line
      );

    return {
      section: `§${7 + idx}.0`,
      page: 9 + idx,
      title: hasExclusion ? `Exclusion & Overage Rule ${idx + 1}` : `Deliverable Clause ${idx + 1}`,
      summary: line.length > 96 ? `${line.slice(0, 96)}…` : line,
      verbatim: line,
      limitValue: line.match(/\$[\d,]+(?:\/hr)?|\d+\s*(?:rounds?|pages?|reels?|hrs?|hours?)/i)?.[0],
      excludedItems: hasExclusion ? words.slice(0, 3) : [],
      keywords: words,
    };
  });

  return {
    documentName: input.documentName,
    clauses,
    aiSource: 'fallback',
  };
}

export function fallbackGenerateGuruBrief(input: GuruReq): GuruRes {
  const bleeding = [...input.clients].sort((a, b) => a.effectiveRate - b.effectiveRate)[0];
  const winner = [...input.clients].sort((a, b) => b.effectiveRate - a.effectiveRate)[0];
  const expansion =
    input.clients.find((c) => c.name.includes('Verve')) ||
    [...input.clients].sort((a, b) => b.grossMarginPct - a.grossMarginPct)[1];
  const auditLead = input.flaggedDeliverables[0];

  const now = new Date();
  const formatted = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    generatedAt: `Dec 28 · ${formatted}`,
    headline: `Net margin sits at ${input.netMarginPct.toFixed(1)}% — approving $${input.totalUnbilledFlagged.toLocaleString()} in pending change orders lifts it to ${input.projectedNetMarginPct.toFixed(1)}%.`,
    bullets: [
      {
        severity: 'critical',
        text: `${bleeding?.name ?? 'Kestrel Labs'} effective rate dropped to $${bleeding?.effectiveRate ?? 53}/hr (${bleeding && bleeding.grossProfit < 0 ? `-$${Math.abs(bleeding.grossProfit).toLocaleString()}` : `$${bleeding?.grossProfit ?? -500}`} gross profit). Approve $${bleeding?.pendingCreep.toLocaleString() ?? '4,800'} in flagged change orders and reprice at renewal (${bleeding?.renewalDays ?? 48}d).`,
        metric: `$${bleeding?.effectiveRate ?? 53}/hr`,
        actionLabel: 'Review Firewall',
        targetRoute: '/firewall',
      },
      {
        severity: 'warning',
        text: auditLead
          ? `${auditLead.clientName} “${auditLead.name}” says ${auditLead.claimedStatus}, yet artifact telemetry shows ${auditLead.passiveSignal}. Send targeted check-in to ${auditLead.assignee}.`
          : `Zero active deliverable contradictions detected across Figma, Drive, and GitHub.`,
        metric: auditLead ? `${auditLead.flag}` : 'Clean',
        actionLabel: 'Open Audit',
        targetRoute: '/supervisor',
      },
      {
        severity: 'opportunity',
        text: `${winner?.name ?? 'Solis Roasters'} (${winner?.retainerType ?? 'E-com CRO & Email'}) earns $${winner?.effectiveRate ?? 155}/hr (${winner?.grossMarginPct.toFixed(1) ?? '64.6'}% margin) with 42 hrs/wk opening in 21 days. Outbound gate is ${input.croGateOpen ? 'GREENLIT' : 'PAUSED by floor settings'}.`,
        metric: `$${winner?.effectiveRate ?? 155}/hr`,
        actionLabel: 'Open Growth Gate',
        targetRoute: '/growth',
      },
      {
        severity: 'warning',
        text: `90-day Unbilled Goodwill Ledger holds $${input.totalGoodwill90d.toLocaleString()} in absorbed favors. Enforce draft-only change orders before work starts to stop margin bleed.`,
        metric: `$${input.totalGoodwill90d.toLocaleString()}`,
        actionLabel: 'View Profit Guru',
        targetRoute: '/profit',
      },
      {
        severity: 'opportunity',
        text: `${expansion?.name ?? 'Verve Health'} renews in ${expansion?.renewalDays ?? 64} days at ${expansion?.grossMarginPct.toFixed(1) ?? '56.6'}% gross margin — pitch the +$2,000/mo CRO add-on this week.`,
        metric: '+$2,000/mo',
        actionLabel: 'Open Dossier',
        targetRoute: `/clients/${expansion?.id ?? 'verve-health'}`,
      },
    ],
    aiSource: 'fallback',
  };
}

export function fallbackResolveCheckIn(input: ResolveReq): ResolveRes {
  const lower = input.teamReply.toLowerCase();
  const isWaitingClient =
    lower.includes('waiting') ||
    lower.includes('client') ||
    lower.includes('copy') ||
    lower.includes('legal') ||
    lower.includes('haven’t sent') ||
    lower.includes('blocked on');
  const isResolved =
    lower.includes('pushed') ||
    lower.includes('uploaded') ||
    lower.includes('updated') ||
    lower.includes('done') ||
    lower.includes('merged') ||
    lower.includes('ready') ||
    lower.includes('sent') ||
    lower.includes('link');

  if (isResolved && !isWaitingClient) {
    return {
      nextFlag: 'Verified',
      nextSignal: 'Artifact updated · just now',
      resolvedNote: `${input.assignee} confirmed delivery artifact update. Contradiction cleared.`,
      escalateToClient: false,
      aiSource: 'fallback',
    };
  }

  if (isWaitingClient) {
    return {
      nextFlag: 'Client Stalled',
      nextSignal: 'Blocked on client input · SLA paused',
      resolvedNote: `Blocker shifted to ${input.clientName}. Recommended: send polite client asset nudge.`,
      escalateToClient: true,
      aiSource: 'fallback',
    };
  }

  return {
    nextFlag: 'At Risk',
    nextSignal: 'Check-in answered · awaiting artifact edit',
    resolvedNote: `${input.assignee} replied; monitoring Figma/Drive/GitHub for new activity within 24h.`,
    escalateToClient: false,
    aiSource: 'fallback',
  };
}

export function fallbackGenerateOutreach(input: OutreachReq): OutreachRes {
  const firstName = input.contactName.split(' ')[0] || 'there';
  return {
    subject: `${input.buyingSignal} — quick ${input.benchmarkClientName} benchmark`,
    body: `Hi ${firstName},\n\nSaw ${input.company} flagged "${input.buyingSignal}."\n\nInstead of adding headcount or waiting on a ramp cycle, our dedicated E-com CRO & Email pod (benchmark client: ${input.benchmarkClientName}, $155/hr verified delivery efficiency) ships 2 storefront experiments and 4 Klaviyo lifecycle flows each month at a flat $${input.estValue.toLocaleString()}/mo.\n\nWe have 42 hrs/wk opening on January 18 — open to a 10-minute Loom teardown of your checkout funnel?\n\nBest,\nAarav Mehta\nNorthstar Creative`,
    aiSource: 'fallback',
  };
}
