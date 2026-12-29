import { z } from 'zod';

export const ChannelSchema = z.enum(['Gmail', 'WhatsApp', 'Slack']);
export type Channel = z.infer<typeof ChannelSchema>;

export const ClientHealthSchema = z.enum(['Bleeding', 'At Risk', 'Watch', 'Healthy']);
export type ClientHealth = z.infer<typeof ClientHealthSchema>;

export const SowClauseSchema = z.object({
  id: z.string(),
  section: z.string(),
  page: z.number().int().positive(),
  title: z.string(),
  summary: z.string(),
  verbatim: z.string(),
  status: z.enum(['Active', 'Triggered']),
  limitValue: z.string().optional(),
  excludedItems: z.array(z.string()).default([]),
  hourlyRate: z.number().positive().optional(),
  keywords: z.array(z.string()).default([]),
});

export type SowClause = z.infer<typeof SowClauseSchema>;

export const AnalyzeMessageRequestSchema = z.object({
  clientId: z.string().min(1).max(100),
  clientName: z.string().min(1).max(120),
  contactName: z.string().min(1).max(120),
  sowDocument: z.string().min(1).max(160),
  channel: ChannelSchema,
  senderName: z.string().min(1).max(120),
  body: z.string().min(1).max(4000),
  autoFlagThresholdUsd: z.number().min(0).max(50000).default(250),
  clauses: z.array(SowClauseSchema).min(1).max(30),
});

export const AnalyzeMessageResponseSchema = z.object({
  classification: z.enum(['OUT_OF_SCOPE', 'IN_SCOPE', 'CLIENT_STALLED']),
  matchedClauseId: z.string(),
  matchedClauseSection: z.string(),
  matchedClausePage: z.number().int().positive(),
  matchedClauseQuote: z.string(),
  driftConfidence: z.number().min(0).max(100),
  quoteReason: z.string(),
  estimatedHours: z.number().min(0).max(500),
  suggestedFee: z.number().min(0).max(250000),
  draftReply: z.string(),
  aiSource: z.enum(['live', 'fallback']),
});

export const ParseSowRequestSchema = z.object({
  clientId: z.string().min(1).max(100),
  clientName: z.string().min(1).max(120),
  documentName: z.string().min(1).max(180),
  rawText: z.string().min(5).max(25000),
});

export const ParsedClauseItemSchema = z.object({
  section: z.string(),
  page: z.number().int().positive(),
  title: z.string(),
  summary: z.string(),
  verbatim: z.string(),
  limitValue: z.string().optional(),
  excludedItems: z.array(z.string()).default([]),
  keywords: z.array(z.string()).default([]),
});

export const ParseSowResponseSchema = z.object({
  documentName: z.string(),
  clauses: z.array(ParsedClauseItemSchema).min(1),
  aiSource: z.enum(['live', 'fallback']),
});

export const GuruBriefRequestSchema = z.object({
  totalRevenue: z.number(),
  totalLaborCost: z.number(),
  fixedOverhead: z.number(),
  netProfit: z.number(),
  netMarginPct: z.number(),
  projectedNetMarginPct: z.number(),
  blendedEffectiveRate: z.number(),
  totalUnbilledFlagged: z.number(),
  totalGoodwill90d: z.number(),
  unresolvedContradictions: z.number(),
  croGateOpen: z.boolean(),
  launchGateOpen: z.boolean(),
  clients: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      retainerType: z.string(),
      fee: z.number(),
      effectiveRate: z.number(),
      grossProfit: z.number(),
      grossMarginPct: z.number(),
      pendingCreep: z.number(),
      goodwill90d: z.number(),
      renewalDays: z.number(),
      status: z.string(),
    })
  ),
  flaggedDeliverables: z.array(
    z.object({
      name: z.string(),
      clientName: z.string(),
      assignee: z.string(),
      claimedStatus: z.string(),
      passiveSignal: z.string(),
      flag: z.string(),
    })
  ),
});

export const GuruMemoBulletSchema = z.object({
  severity: z.enum(['critical', 'warning', 'opportunity']),
  text: z.string(),
  metric: z.string().optional(),
  actionLabel: z.string().optional(),
  targetRoute: z.string(),
});

export const GuruBriefResponseSchema = z.object({
  generatedAt: z.string(),
  headline: z.string(),
  bullets: z.array(GuruMemoBulletSchema).min(3).max(5),
  aiSource: z.enum(['live', 'fallback']),
});

export const ResolveCheckInRequestSchema = z.object({
  auditId: z.string().min(1).max(100),
  deliverableName: z.string().min(1).max(160),
  clientName: z.string().min(1).max(120),
  assignee: z.string().min(1).max(120),
  claimedStatus: z.string().max(120),
  passiveSignal: z.string().max(160),
  teamReply: z.string().min(1).max(2000),
});

export const ResolveCheckInResponseSchema = z.object({
  nextFlag: z.enum(['Contradiction', 'At Risk', 'Client Stalled', 'Verified']),
  nextSignal: z.string(),
  resolvedNote: z.string(),
  escalateToClient: z.boolean(),
  aiSource: z.enum(['live', 'fallback']),
});

export const GenerateOutreachRequestSchema = z.object({
  prospectId: z.string().min(1).max(100),
  company: z.string().min(1).max(140),
  contactName: z.string().min(1).max(120),
  contactTitle: z.string().max(120),
  buyingSignal: z.string().min(1).max(300),
  pod: z.enum(['cro', 'launch']),
  estValue: z.number().positive(),
  serviceAvgEffectiveRate: z.number(),
  podProjectedUtilization30d: z.number(),
  minGreenlitRateUsd: z.number(),
  maxPodUtilizationPct: z.number(),
  benchmarkClientName: z.string().default('Solis Roasters'),
});

export const GenerateOutreachResponseSchema = z.object({
  subject: z.string(),
  body: z.string(),
  aiSource: z.enum(['live', 'fallback']),
});
