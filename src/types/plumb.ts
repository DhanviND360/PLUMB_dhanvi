export type RouteId =
  | 'landing'
  | 'onboarding'
  | 'founder-brief'
  | 'scope-firewall'
  | 'delivery-audit'
  | 'profit-guru'
  | 'growth-gate'
  | 'clients'
  | 'overlay-rules'
  | 'mobile-wa';

export type Channel = 'Gmail' | 'WhatsApp' | 'Slack';

export type ClientHealth = 'Bleeding' | 'At Risk' | 'Watch' | 'Healthy';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  isContractor: boolean;
  seatCost: number;
}

export interface SowClause {
  id: string;
  section: string;
  page: number;
  title: string;
  summary: string;
  verbatim: string;
  status: 'Active' | 'Triggered';
  limitValue?: string;
  excludedItems: string[];
  hourlyRate?: number;
  keywords: string[];
}

export interface ArtifactEvent {
  id: string;
  timestamp: string;
  source: 'Figma' | 'Drive' | 'GitHub' | 'Slack' | 'Gmail' | 'WhatsApp';
  title: string;
  detail: string;
  tone?: 'neutral' | 'watch' | 'bleeding' | 'healthy';
}

export interface GoodwillEntry {
  id: string;
  clientId: string;
  clientName: string;
  date: string;
  description: string;
  hours: number;
  dollarValue: number;
  sourceChannel: Channel;
}

export interface ClientAccount {
  id: string;
  name: string;
  retainerType: string;
  fee: number;
  contractedHours: number;
  reconstructedHours: number;
  laborRatePerHour: number;
  figmaEdits: number;
  driveRevisions: number;
  gitCommits: number;
  emailThreads: number;
  slackWaExchanges: number;
  threadsCount: number;
  renewalDays: number;
  goodwill90d: number;
  sowDocument: string;
  contactName: string;
  contactRole: string;
  contactEmail: string;
  status: ClientHealth;
  clauses: SowClause[];
  timeline: ArtifactEvent[];
  renewalMemo: string;
  renewalActionLabel: string;
  renewalBadge: 'REPRICE REQUIRED' | 'EXPANSION READY' | 'MONITOR' | 'HEALTHY';
  renewalRecommendation: string;
  renewalEvidence: string;
}

export type ScopeItemStatus =
  | 'pending'
  | 'approved_sent'
  | 'absorbed_goodwill'
  | 'dismissed_in_scope';

export type ScopeClassification = 'OUT_OF_SCOPE' | 'IN_SCOPE' | 'CLIENT_STALLED';

export interface ScopeMessage {
  id: string;
  clientId: string;
  clientName: string;
  senderName: string;
  senderRole: string;
  senderEmail: string;
  channel: Channel;
  timestamp: string;
  subject: string;
  preview: string;
  bodyBefore: string;
  bodyHighlight: string;
  bodyAfter: string;
  classification: ScopeClassification;
  driftConfidence: number;
  quoteReason?: string;
  quoteAmount: number;
  estimatedHours: number;
  hourlyRate: number;
  sowDoc: string;
  sowClauseSection: string;
  sowClausePage: number;
  sowClauseQuote: string;
  draftReply: string;
  status: ScopeItemStatus;
  resolvedAt?: string;
  aiSource?: 'live' | 'fallback';
}

export type DeliverableAuditFlag =
  | 'Contradiction'
  | 'At Risk'
  | 'Client Stalled'
  | 'Verified';

export interface SignalTimelineEntry {
  id: string;
  timeLabel: string;
  source: string;
  description: string;
  tone: 'watch' | 'bleeding' | 'healthy' | 'muted';
}

export interface Deliverable {
  id: string;
  clientId: string;
  clientName: string;
  name: string;
  assignee: string;
  claimedStatus: string;
  passiveSignal: string;
  signalIcon: 'figma' | 'drive' | 'mail' | 'code' | 'sync';
  flag: DeliverableAuditFlag;
  actionLabel: string;
  draftDm: string;
  dmSent: boolean;
  resolvedNote?: string;
  timeline: SignalTimelineEntry[];
}

export interface Prospect {
  id: string;
  company: string;
  domain: string;
  pod: 'cro' | 'launch';
  buyingSignal: string;
  signalSource: string;
  estValue: number;
  estHours: number;
  estMarginPct: number;
  contactName: string;
  contactTitle: string;
  contactEmail: string;
  emailSubject: string;
  emailBody: string;
  queued: boolean;
  skipped?: boolean;
  lockedReason?: string;
}

export interface Integration {
  id: string;
  name: string;
  shortLabel: string;
  category: string;
  accessMode: 'Draft-Only' | 'Read-Only';
  connected: boolean;
  metricLabel: string;
  lastSynced: string;
  syncing?: boolean;
}

export interface ContractorSeat {
  id: string;
  name: string;
  role: string;
  cost: number;
}

export interface ThresholdSettings {
  autoFlagDriftUsd: number;
  minGreenlitRate: number;
  maxPodUtilizationPct: number;
  draftOnlyGuardrail: boolean;
}

export interface GuruMemoBullet {
  severity: 'critical' | 'warning' | 'opportunity';
  text: string;
  metric?: string;
  actionLabel?: string;
  targetRoute: string;
}

export interface GuruMemo {
  generatedAt: string;
  headline: string;
  bullets: GuruMemoBullet[];
  aiSource: 'live' | 'fallback';
}

export interface ToastNotice {
  id: string;
  message: string;
  tone: 'default' | 'healthy' | 'watch' | 'bleeding';
}

export interface OnboardingState {
  completed: boolean;
  agencyName: string;
  teamSize: '1–5' | '6–15' | '16–25';
  primaryPain: 'scope_creep' | 'delivery_slip' | 'margin_blind';
  firstSowLabel: string;
  checklistDismissed: boolean;
  completedSteps: {
    setup: boolean;
    reviewedScope: boolean;
    simulatedAsk: boolean;
    viewedProfit: boolean;
  };
}

export interface PlumbState {
  onboarding: OnboardingState;
  team: TeamMember[];
  clients: ClientAccount[];
  scopeMessages: ScopeMessage[];
  deliverables: Deliverable[];
  prospects: Prospect[];
  goodwillLedger: GoodwillEntry[];
  integrations: Integration[];
  contractors: ContractorSeat[];
  thresholds: ThresholdSettings;
  guruMemo: GuruMemo;
  croRetainerSlider: number;
  activeBriefRevision: number;
  briefLastRefreshed: string;
  selectedClientId: string;
  selectedScopeId: string;
  selectedDeliverableId: string;
}
