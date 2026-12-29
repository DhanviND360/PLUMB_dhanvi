import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { INITIAL_PLUMB_STATE } from '../data/initialData';
import {
  fallbackAnalyzeMessage,
  fallbackGenerateGuruBrief,
  fallbackGenerateOutreach,
  fallbackParseSow,
  fallbackResolveCheckIn,
} from '../lib/fallbackAi';
import {
  BLENDED_LABOR_RATE,
  calcEffectiveHourlyRate,
  calcGrossMarginPct,
  evaluateServiceGate,
  FIXED_MONTHLY_OVERHEAD,
} from '../lib/metrics';
import {
  Channel,
  ClientAccount,
  OnboardingState,
  PlumbState,
  RouteId,
  ScopeMessage,
  SowClause,
  ThresholdSettings,
  ToastNotice,
} from '../types/plumb';

const STORAGE_KEY = 'plumb_workspace_state_v2';

export interface DerivedMetrics {
  baselineMonthlyRevenue: number;
  baselineDeliveryHours: number;
  baselineLaborCost: number;
  fixedOverhead: number;
  baselineNetProfit: number;
  baselineNetMarginPct: number;
  recoveredChangeOrderUsd: number;
  projectedNetProfitAfterApprovals: number;
  projectedNetMarginPct: number;
  blendedEffectiveRate: number;
  totalUnbilledCreepFlagged: number;
  pendingScopeCount: number;
  unresolvedAuditCount: number;
  totalGoodwill90d: number;
  croGateOpen: boolean;
  croGateReason: string;
  launchGateOpen: boolean;
  launchGateReason: string;
  connectedChannelCount: number;
}

interface SimulateMessageInput {
  clientId: string;
  channel: Channel;
  senderName?: string;
  messageText: string;
}

interface PlumbContextValue {
  state: PlumbState;
  route: RouteId;
  aiStatus: { mode: 'live' | 'fallback'; model: string };
  isBusy: {
    brief: boolean;
    analyze: boolean;
    resolve: boolean;
    sow: boolean;
    outreachId: string | null;
  };
  setRoute: (route: RouteId) => void;
  navigatePath: (path: string) => void;
  navigateToClient: (clientId: string) => void;
  navigateToScope: (scopeId: string) => void;
  navigateToAudit: (deliverableId: string) => void;
  metrics: DerivedMetrics;
  toasts: ToastNotice[];
  dismissToast: (id: string) => void;
  pushToast: (message: string, tone?: ToastNotice['tone']) => void;
  // Modals
  simulateModalOpen: boolean;
  simulateDefaultChannel: Channel;
  openSimulateModal: (channel?: Channel) => void;
  closeSimulateModal: () => void;
  // Actions
  refreshBrief: () => Promise<void>;
  approveAndSendScope: (
    scopeId: string,
    editedQuote?: number,
    editedHours?: number,
    editedReply?: string
  ) => void;
  absorbAsGoodwill: (scopeId: string, editedQuote?: number) => void;
  dismissScopeAsInScope: (scopeId: string) => void;
  updateScopeDraft: (
    scopeId: string,
    patch: Partial<Pick<ScopeMessage, 'quoteAmount' | 'estimatedHours' | 'draftReply'>>
  ) => void;
  simulateIncomingMessage: (input: SimulateMessageInput) => Promise<ScopeMessage>;
  sendDeliverablePing: (deliverableId: string, customMessage?: string) => void;
  postTeamReply: (deliverableId: string, replyText: string) => Promise<void>;
  setCroRetainerSlider: (val: number) => void;
  toggleQueueProspect: (prospectId: string) => void;
  regenerateProspectDraft: (prospectId: string) => Promise<void>;
  updateProspectEmail: (prospectId: string, subject: string, body: string) => void;
  updateClientMemo: (clientId: string, memo: string) => void;
  parseAndAddClientSow: (
    clientId: string,
    docName: string,
    rawText: string
  ) => Promise<void>;
  syncIntegration: (integrationId: string) => void;
  toggleIntegrationConnection: (integrationId: string) => void;
  updateThresholds: (patch: Partial<ThresholdSettings>) => void;
  addContractor: (name: string) => void;
  removeContractor: (id: string) => void;
  setSelectedClientId: (id: string) => void;
  setSelectedScopeId: (id: string) => void;
  setSelectedDeliverableId: (id: string) => void;
  completeOnboarding: (patch: {
    agencyName?: string;
    teamSize?: OnboardingState['teamSize'];
    primaryPain?: OnboardingState['primaryPain'];
    firstSowLabel?: string;
    targetRoute?: RouteId;
  }) => void;
  dismissChecklist: () => void;
  reopenOnboarding: () => void;
  resetDemoData: () => void;
}

const PlumbContext = createContext<PlumbContextValue | null>(null);

function pathToRoute(pathname: string): { route: RouteId; clientId?: string } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/landing') return { route: 'landing' };
  if (clean === '/onboarding' || clean === '/setup') return { route: 'onboarding' };
  if (clean === '/demo') return { route: 'founder-brief' };
  if (clean === '/firewall') return { route: 'scope-firewall' };
  if (clean === '/supervisor') return { route: 'delivery-audit' };
  if (clean === '/profit') return { route: 'profit-guru' };
  if (clean === '/growth') return { route: 'growth-gate' };
  if (clean === '/integrations') return { route: 'overlay-rules' };
  if (clean === '/mobile-wa') return { route: 'mobile-wa' };
  if (clean.startsWith('/clients/')) {
    return { route: 'clients', clientId: clean.replace('/clients/', '') };
  }
  if (clean === '/clients') return { route: 'clients' };
  return { route: 'landing' };
}

function routeToPath(route: RouteId, selectedClientId?: string): string {
  switch (route) {
    case 'landing':
      return '/';
    case 'onboarding':
      return '/onboarding';
    case 'founder-brief':
      return '/demo';
    case 'scope-firewall':
      return '/firewall';
    case 'delivery-audit':
      return '/supervisor';
    case 'profit-guru':
      return '/profit';
    case 'growth-gate':
      return '/growth';
    case 'clients':
      return `/clients/${selectedClientId || 'kestrel-labs'}`;
    case 'overlay-rules':
      return '/integrations';
    case 'mobile-wa':
      return '/mobile-wa';
  }
}

function loadState(): PlumbState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PLUMB_STATE;
    const parsed = JSON.parse(raw) as PlumbState;
    if (
      !parsed ||
      !Array.isArray(parsed.clients) ||
      !Array.isArray(parsed.scopeMessages) ||
      !parsed.guruMemo
    ) {
      return INITIAL_PLUMB_STATE;
    }
    return {
      ...parsed,
      onboarding: parsed.onboarding
        ? {
            ...INITIAL_PLUMB_STATE.onboarding,
            ...parsed.onboarding,
            completedSteps: {
              ...INITIAL_PLUMB_STATE.onboarding.completedSteps,
              ...(parsed.onboarding.completedSteps || {}),
            },
          }
        : INITIAL_PLUMB_STATE.onboarding,
    };
  } catch {
    return INITIAL_PLUMB_STATE;
  }
}

export function getClientEconomics(client: ClientAccount, recoveredForClient = 0) {
  const laborCost = Math.round(client.reconstructedHours * BLENDED_LABOR_RATE);
  const netProfit = client.fee - laborCost;
  const effectiveRate = calcEffectiveHourlyRate(client.fee, client.reconstructedHours);
  const netMarginPct = calcGrossMarginPct(client.fee, 0, client.reconstructedHours);
  const adjustedFee = client.fee + recoveredForClient;
  const adjustedProfit = adjustedFee - laborCost;
  const adjustedMarginPct = calcGrossMarginPct(
    client.fee,
    recoveredForClient,
    client.reconstructedHours
  );
  return {
    laborCost,
    netProfit,
    effectiveRate,
    netMarginPct,
    adjustedFee,
    adjustedProfit,
    adjustedMarginPct,
  };
}

export const PlumbProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlumbState>(() => {
    const base = loadState();
    const initialLoc = pathToRoute(window.location.pathname);
    if (
      initialLoc.clientId &&
      base.clients.some((c) => c.id === initialLoc.clientId)
    ) {
      return { ...base, selectedClientId: initialLoc.clientId };
    }
    return base;
  });

  const [route, setRouteState] = useState<RouteId>(() => {
    return pathToRoute(window.location.pathname).route;
  });

  const [aiStatus, setAiStatus] = useState<{ mode: 'live' | 'fallback'; model: string }>({
    mode: 'fallback',
    model: 'gemini-2.5-flash',
  });

  const [isBusy, setIsBusy] = useState({
    brief: false,
    analyze: false,
    resolve: false,
    sow: false,
    outreachId: null as string | null,
  });

  const [simulateModalOpen, setSimulateModalOpen] = useState(false);
  const [simulateDefaultChannel, setSimulateDefaultChannel] =
    useState<Channel>('WhatsApp');
  const [toasts, setToasts] = useState<ToastNotice[]>([]);

  // Fetch server AI mode once
  useEffect(() => {
    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && (data.aiMode === 'live' || data.aiMode === 'fallback')) {
          setAiStatus({ mode: data.aiMode, model: data.model || 'gemini-2.5-flash' });
        }
      })
      .catch(() => {
        // Keep local fallback status cleanly
      });
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage failures
    }
  }, [state]);

  // Listen to browser back/forward
  useEffect(() => {
    const onPop = () => {
      const match = pathToRoute(window.location.pathname);
      setRouteState(match.route);
      if (match.clientId) {
        setState((prev) => ({ ...prev, selectedClientId: match.clientId! }));
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const setRoute = useCallback(
    (nextRoute: RouteId) => {
      setRouteState(nextRoute);
      if (nextRoute === 'profit-guru' || nextRoute === 'founder-brief') {
        setState((prev) =>
          prev.onboarding.completedSteps.viewedProfit
            ? prev
            : {
                ...prev,
                onboarding: {
                  ...prev.onboarding,
                  completedSteps: {
                    ...prev.onboarding.completedSteps,
                    viewedProfit: true,
                  },
                },
              }
        );
      }
      const nextPath = routeToPath(nextRoute, state.selectedClientId);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
    },
    [state.selectedClientId]
  );

  const navigatePath = useCallback((path: string) => {
    const match = pathToRoute(path);
    setRouteState(match.route);
    if (match.clientId) {
      setState((prev) => ({ ...prev, selectedClientId: match.clientId! }));
    }
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (message: string, tone: ToastNotice['tone'] = 'default') => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3400);
    },
    []
  );

  const metrics = useMemo<DerivedMetrics>(() => {
    const baseClientFees = state.clients.reduce((sum, c) => sum + c.fee, 0);
    const baselineDeliveryHours = state.clients.reduce(
      (sum, c) => sum + c.reconstructedHours,
      0
    );
    const baselineLaborCost = baselineDeliveryHours * BLENDED_LABOR_RATE;

    const recoveredChangeOrderUsd = state.scopeMessages
      .filter((m) => m.classification === 'OUT_OF_SCOPE' && m.status === 'approved_sent')
      .reduce((sum, m) => sum + m.quoteAmount, 0);

    const pendingScopeItems = state.scopeMessages.filter(
      (m) => m.classification === 'OUT_OF_SCOPE' && m.status === 'pending'
    );
    const totalUnbilledCreepFlagged = pendingScopeItems.reduce(
      (sum, m) => sum + m.quoteAmount,
      0
    );

    const totalRevenue = baseClientFees + recoveredChangeOrderUsd;
    const netProfit = totalRevenue - baselineLaborCost - FIXED_MONTHLY_OVERHEAD;
    const netMarginPct = Number(
      ((netProfit / Math.max(totalRevenue, 1)) * 100).toFixed(1)
    );

    const projectedRevenue = totalRevenue + totalUnbilledCreepFlagged;
    const projectedNetProfitAfterApprovals =
      projectedRevenue - baselineLaborCost - FIXED_MONTHLY_OVERHEAD;
    const projectedNetMarginPct = Number(
      ((projectedNetProfitAfterApprovals / Math.max(projectedRevenue, 1)) * 100).toFixed(1)
    );

    const blendedEffectiveRate = Math.round(
      totalRevenue / Math.max(baselineDeliveryHours, 1)
    );

    const unresolvedAuditCount = state.deliverables.filter(
      (d) => d.flag === 'Contradiction' || d.flag === 'At Risk'
    ).length;

    const totalGoodwill90d = state.goodwillLedger.reduce(
      (sum, e) => sum + e.dollarValue,
      0
    );

    const croEval = evaluateServiceGate(
      155,
      62,
      state.thresholds.minGreenlitRate,
      state.thresholds.maxPodUtilizationPct,
      'E-com CRO'
    );
    const launchEval = evaluateServiceGate(
      53,
      104,
      state.thresholds.minGreenlitRate,
      state.thresholds.maxPodUtilizationPct,
      'Launch'
    );

    return {
      baselineMonthlyRevenue: totalRevenue,
      baselineDeliveryHours,
      baselineLaborCost,
      fixedOverhead: FIXED_MONTHLY_OVERHEAD,
      baselineNetProfit: netProfit,
      baselineNetMarginPct: netMarginPct,
      recoveredChangeOrderUsd,
      projectedNetProfitAfterApprovals,
      projectedNetMarginPct,
      blendedEffectiveRate,
      totalUnbilledCreepFlagged,
      pendingScopeCount: pendingScopeItems.length,
      unresolvedAuditCount,
      totalGoodwill90d,
      croGateOpen: croEval.status === 'greenlit',
      croGateReason: croEval.reason,
      launchGateOpen: launchEval.status === 'greenlit',
      launchGateReason: launchEval.reason,
      connectedChannelCount: state.integrations.filter((i) => i.connected).length,
    };
  }, [state]);

  const navigateToClient = useCallback((clientId: string) => {
    setState((prev) => ({ ...prev, selectedClientId: clientId }));
    setRouteState('clients');
    const nextPath = `/clients/${clientId}`;
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  }, []);

  const navigateToScope = useCallback((scopeId: string) => {
    setState((prev) => ({ ...prev, selectedScopeId: scopeId }));
    setRouteState('scope-firewall');
    if (window.location.pathname !== '/firewall') {
      window.history.pushState({}, '', '/firewall');
    }
  }, []);

  const navigateToAudit = useCallback((deliverableId: string) => {
    setState((prev) => ({ ...prev, selectedDeliverableId: deliverableId }));
    setRouteState('delivery-audit');
    if (window.location.pathname !== '/supervisor') {
      window.history.pushState({}, '', '/supervisor');
    }
  }, []);

  const refreshBrief = useCallback(async () => {
    setIsBusy((prev) => ({ ...prev, brief: true }));
    const payload = {
      totalRevenue: metrics.baselineMonthlyRevenue,
      totalLaborCost: metrics.baselineLaborCost,
      fixedOverhead: metrics.fixedOverhead,
      netProfit: metrics.baselineNetProfit,
      netMarginPct: metrics.baselineNetMarginPct,
      projectedNetMarginPct: metrics.projectedNetMarginPct,
      blendedEffectiveRate: metrics.blendedEffectiveRate,
      totalUnbilledFlagged: metrics.totalUnbilledCreepFlagged,
      totalGoodwill90d: metrics.totalGoodwill90d,
      unresolvedContradictions: metrics.unresolvedAuditCount,
      croGateOpen: metrics.croGateOpen,
      launchGateOpen: metrics.launchGateOpen,
      clients: state.clients.map((c) => {
        const rec = state.scopeMessages
          .filter((m) => m.clientId === c.id && m.status === 'approved_sent')
          .reduce((s, m) => s + m.quoteAmount, 0);
        const pendingCreep = state.scopeMessages
          .filter(
            (m) =>
              m.clientId === c.id &&
              m.classification === 'OUT_OF_SCOPE' &&
              m.status === 'pending'
          )
          .reduce((s, m) => s + m.quoteAmount, 0);
        const econ = getClientEconomics(c, rec);
        return {
          id: c.id,
          name: c.name,
          retainerType: c.retainerType,
          fee: econ.adjustedFee,
          effectiveRate: calcEffectiveHourlyRate(econ.adjustedFee, c.reconstructedHours),
          grossProfit: econ.adjustedProfit,
          grossMarginPct: econ.adjustedMarginPct,
          pendingCreep,
          goodwill90d: c.goodwill90d,
          renewalDays: c.renewalDays,
          status: c.status,
        };
      }),
      flaggedDeliverables: state.deliverables
        .filter((d) => d.flag === 'Contradiction' || d.flag === 'At Risk')
        .map((d) => ({
          name: d.name,
          clientName: d.clientName,
          assignee: d.assignee,
          claimedStatus: d.claimedStatus,
          passiveSignal: d.passiveSignal,
          flag: d.flag,
        })),
    };

    try {
      const res = await fetch('/api/generate-guru-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const memo = res.ok ? await res.json() : fallbackGenerateGuruBrief(payload);
      setState((prev) => ({
        ...prev,
        guruMemo: memo,
        activeBriefRevision: prev.activeBriefRevision + 1,
        briefLastRefreshed: memo.generatedAt,
      }));
      pushToast(
        `Profit Guru brief regenerated (${memo.aiSource === 'live' ? 'Live Gemini' : 'Local Fallback'}).`,
        'healthy'
      );
    } catch {
      const memo = fallbackGenerateGuruBrief(payload);
      setState((prev) => ({
        ...prev,
        guruMemo: memo,
        activeBriefRevision: prev.activeBriefRevision + 1,
        briefLastRefreshed: memo.generatedAt,
      }));
      pushToast('Profit Guru brief refreshed via local fallback.', 'healthy');
    } finally {
      setIsBusy((prev) => ({ ...prev, brief: false }));
    }
  }, [metrics, state.clients, state.scopeMessages, state.deliverables, pushToast]);

  const approveAndSendScope = useCallback(
    (
      scopeId: string,
      editedQuote?: number,
      editedHours?: number,
      editedReply?: string
    ) => {
      let targetLabel = '';
      setState((prev) => {
        const target = prev.scopeMessages.find((m) => m.id === scopeId);
        if (!target || target.status !== 'pending') return prev;
        const quote = editedQuote ?? target.quoteAmount;
        const hrs = editedHours ?? target.estimatedHours;
        targetLabel = `${target.clientName} (+$${quote.toLocaleString()}) via ${target.channel}`;

        return {
          ...prev,
          onboarding: {
            ...prev.onboarding,
            completedSteps: {
              ...prev.onboarding.completedSteps,
              reviewedScope: true,
            },
          },
          scopeMessages: prev.scopeMessages.map((m) =>
            m.id === scopeId
              ? {
                  ...m,
                  quoteAmount: quote,
                  estimatedHours: hrs,
                  draftReply: editedReply ?? m.draftReply,
                  status: 'approved_sent',
                  resolvedAt: 'Just now',
                }
              : m
          ),
          clients: prev.clients.map((c) =>
            c.id === target.clientId
              ? {
                  ...c,
                  timeline: [
                    {
                      id: `evt-${Date.now()}`,
                      timestamp: 'Just now',
                      source: target.channel,
                      title: `Change order approved & sent ($${quote.toLocaleString()})`,
                      detail: `Draft sent via ${target.channel} citing ${target.sowClauseSection}.`,
                      tone: 'healthy',
                    },
                    ...c.timeline,
                  ],
                }
              : c
          ),
        };
      });
      if (targetLabel) {
        pushToast(`Quote approved & sent: ${targetLabel}`, 'healthy');
      }
    },
    [pushToast]
  );

  const absorbAsGoodwill = useCallback(
    (scopeId: string, editedQuote?: number) => {
      let toastMsg = '';
      setState((prev) => {
        const target = prev.scopeMessages.find((m) => m.id === scopeId);
        if (!target || target.status !== 'pending') return prev;
        const quote = editedQuote ?? target.quoteAmount;
        toastMsg = `Logged $${quote.toLocaleString()} to ${target.clientName} 90-day goodwill ledger.`;
        return {
          ...prev,
          onboarding: {
            ...prev.onboarding,
            completedSteps: {
              ...prev.onboarding.completedSteps,
              reviewedScope: true,
            },
          },
          scopeMessages: prev.scopeMessages.map((m) =>
            m.id === scopeId
              ? {
                  ...m,
                  quoteAmount: quote,
                  status: 'absorbed_goodwill',
                  resolvedAt: 'Just now',
                }
              : m
          ),
          goodwillLedger: [
            {
              id: `gw-${Date.now()}`,
              clientId: target.clientId,
              clientName: target.clientName,
              date: 'Dec 28, 2026',
              description: target.preview.slice(0, 72),
              hours: target.estimatedHours,
              dollarValue: quote,
              sourceChannel: target.channel,
            },
            ...prev.goodwillLedger,
          ],
          clients: prev.clients.map((c) =>
            c.id === target.clientId
              ? {
                  ...c,
                  goodwill90d: c.goodwill90d + quote,
                  timeline: [
                    {
                      id: `evt-${Date.now()}`,
                      timestamp: 'Just now',
                      source: target.channel,
                      title: `Absorbed $${quote.toLocaleString()} as goodwill`,
                      detail: `Logged to 90-day ledger (${target.sowClauseSection}).`,
                      tone: 'watch',
                    },
                    ...c.timeline,
                  ],
                }
              : c
          ),
        };
      });
      if (toastMsg) pushToast(toastMsg, 'watch');
    },
    [pushToast]
  );

  const dismissScopeAsInScope = useCallback(
    (scopeId: string) => {
      setState((prev) => ({
        ...prev,
        onboarding: {
          ...prev.onboarding,
          completedSteps: {
            ...prev.onboarding.completedSteps,
            reviewedScope: true,
          },
        },
        scopeMessages: prev.scopeMessages.map((m) =>
          m.id === scopeId
            ? {
                ...m,
                classification: 'IN_SCOPE',
                status: 'dismissed_in_scope',
                resolvedAt: 'Just now',
              }
            : m
        ),
      }));
      pushToast('Item dismissed as In Scope.');
    },
    [pushToast]
  );

  const updateScopeDraft = useCallback(
    (
      scopeId: string,
      patch: Partial<Pick<ScopeMessage, 'quoteAmount' | 'estimatedHours' | 'draftReply'>>
    ) => {
      setState((prev) => ({
        ...prev,
        scopeMessages: prev.scopeMessages.map((m) =>
          m.id === scopeId ? { ...m, ...patch } : m
        ),
      }));
    },
    []
  );

  const simulateIncomingMessage = useCallback(
    async ({
      clientId,
      channel,
      senderName,
      messageText,
    }: SimulateMessageInput): Promise<ScopeMessage> => {
      setIsBusy((prev) => ({ ...prev, analyze: true }));
      const client =
        state.clients.find((c) => c.id === clientId) || state.clients[0];
      const trimmed =
        messageText.trim() ||
        'Hey quick tweak — can we also spin up a German landing page and 2 promo videos before Friday?';
      const sender = senderName?.trim() || client.contactName;

      const reqPayload = {
        clientId: client.id,
        clientName: client.name,
        contactName: sender,
        sowDocument: client.sowDocument,
        channel,
        senderName: sender,
        body: trimmed,
        autoFlagThresholdUsd: state.thresholds.autoFlagDriftUsd,
        clauses: client.clauses,
      };

      let result;
      try {
        const res = await fetch('/api/analyze-message', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reqPayload),
        });
        result = res.ok ? await res.json() : fallbackAnalyzeMessage(reqPayload);
      } catch {
        result = fallbackAnalyzeMessage(reqPayload);
      } finally {
        setIsBusy((prev) => ({ ...prev, analyze: false }));
      }

      const now = new Date();
      const timeLabel = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });

      const newMsg: ScopeMessage = {
        id: `scope-${Date.now()}`,
        clientId: client.id,
        clientName: client.name,
        senderName: sender,
        senderRole: client.contactRole,
        senderEmail: client.contactEmail,
        channel,
        timestamp: timeLabel,
        subject: `Simulated ${channel} Message`,
        preview: trimmed,
        bodyBefore: 'Quick note from our team before sprint lock.',
        bodyHighlight: trimmed,
        bodyAfter: 'Let us know how soon we can kick this off.',
        classification: result.classification,
        driftConfidence: result.driftConfidence,
        quoteReason: result.quoteReason,
        quoteAmount: result.suggestedFee,
        estimatedHours: result.estimatedHours,
        hourlyRate: 130,
        sowDoc: client.sowDocument,
        sowClauseSection: result.matchedClauseSection,
        sowClausePage: result.matchedClausePage,
        sowClauseQuote: result.matchedClauseQuote,
        draftReply: result.draftReply,
        status:
          result.classification === 'OUT_OF_SCOPE' ? 'pending' : 'dismissed_in_scope',
        aiSource: result.aiSource,
      };

      setState((prev) => ({
        ...prev,
        onboarding: {
          ...prev.onboarding,
          completedSteps: {
            ...prev.onboarding.completedSteps,
            simulatedAsk: true,
          },
        },
        scopeMessages: [newMsg, ...prev.scopeMessages],
        selectedScopeId: newMsg.id,
        clients: prev.clients.map((c) =>
          c.id === client.id
            ? {
                ...c,
                timeline: [
                  {
                    id: `evt-${Date.now()}`,
                    timestamp: `Today · ${timeLabel}`,
                    source: channel,
                    title:
                      result.classification === 'OUT_OF_SCOPE'
                        ? `Drift flagged ($${result.suggestedFee.toLocaleString()})`
                        : 'Incoming message verified',
                    detail: `${trimmed} (${result.matchedClauseSection})`,
                    tone: result.classification === 'OUT_OF_SCOPE' ? 'bleeding' : 'healthy',
                  },
                  ...c.timeline,
                ],
                clauses: c.clauses.map((cl) =>
                  cl.id === result.matchedClauseId &&
                  result.classification === 'OUT_OF_SCOPE'
                    ? { ...cl, status: 'Triggered' }
                    : cl
                ),
              }
            : c
        ),
      }));

      setSimulateModalOpen(false);
      setRouteState('scope-firewall');
      if (window.location.pathname !== '/firewall') {
        window.history.pushState({}, '', '/firewall');
      }

      pushToast(
        result.classification === 'OUT_OF_SCOPE'
          ? `Scope drift caught on ${client.name} · $${result.suggestedFee.toLocaleString()} draft ready.`
          : `Analyzed against ${client.sowDocument}: In Scope.`,
        result.classification === 'OUT_OF_SCOPE' ? 'bleeding' : 'healthy'
      );

      return newMsg;
    },
    [state.clients, state.thresholds.autoFlagDriftUsd, pushToast]
  );

  const sendDeliverablePing = useCallback(
    (deliverableId: string, customMessage?: string) => {
      let label = '';
      setState((prev) => {
        const target = prev.deliverables.find((d) => d.id === deliverableId);
        if (!target) return prev;
        label = `${target.assignee} (${target.name})`;
        return {
          ...prev,
          deliverables: prev.deliverables.map((d) =>
            d.id === deliverableId
              ? {
                  ...d,
                  dmSent: true,
                  timeline: [
                    {
                      id: `st-${Date.now()}`,
                      timeLabel: 'Just now · Slack / WA DM',
                      source: 'Slack',
                      description: customMessage || `Check-in sent: “${d.draftDm}”`,
                      tone: 'healthy',
                    },
                    ...d.timeline,
                  ],
                }
              : d
          ),
        };
      });
      if (label) {
        pushToast(`Targeted check-in sent to ${label}.`, 'healthy');
      }
    },
    [pushToast]
  );

  const postTeamReply = useCallback(
    async (deliverableId: string, replyText: string) => {
      const cleaned = replyText.trim();
      if (!cleaned) return;
      const target = state.deliverables.find((d) => d.id === deliverableId);
      if (!target) return;

      setIsBusy((prev) => ({ ...prev, resolve: true }));
      const payload = {
        auditId: target.id,
        deliverableName: target.name,
        clientName: target.clientName,
        assignee: target.assignee,
        claimedStatus: target.claimedStatus,
        passiveSignal: target.passiveSignal,
        teamReply: cleaned,
      };

      let result;
      try {
        const res = await fetch('/api/resolve-checkin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        result = res.ok ? await res.json() : fallbackResolveCheckIn(payload);
      } catch {
        result = fallbackResolveCheckIn(payload);
      } finally {
        setIsBusy((prev) => ({ ...prev, resolve: false }));
      }

      setState((prev) => ({
        ...prev,
        deliverables: prev.deliverables.map((d) =>
          d.id !== deliverableId
            ? d
            : {
                ...d,
                flag: result.nextFlag,
                passiveSignal: result.nextSignal,
                resolvedNote: result.resolvedNote,
                timeline: [
                  {
                    id: `eval-${Date.now()}`,
                    timeLabel: `Just now · Plumb Audit`,
                    source: 'Audit',
                    description: result.resolvedNote,
                    tone:
                      result.nextFlag === 'Verified'
                        ? 'healthy'
                        : result.nextFlag === 'Client Stalled'
                        ? 'watch'
                        : 'bleeding',
                  },
                  {
                    id: `reply-${Date.now() - 1}`,
                    timeLabel: `Just now · ${d.assignee}`,
                    source: 'Slack',
                    description: `“${cleaned}”`,
                    tone: 'muted',
                  },
                  ...d.timeline,
                ],
              }
        ),
      }));

      pushToast(
        result.nextFlag === 'Verified'
          ? `Contradiction resolved — ${target.name} verified.`
          : `${target.name} moved to ${result.nextFlag}.`,
        result.nextFlag === 'Verified' ? 'healthy' : 'watch'
      );
    },
    [state.deliverables, pushToast]
  );

  const setCroRetainerSlider = useCallback((val: number) => {
    setState((prev) => ({
      ...prev,
      croRetainerSlider: Math.max(0, Math.min(3, val)),
    }));
  }, []);

  const toggleQueueProspect = useCallback(
    (prospectId: string) => {
      let company = '';
      setState((prev) => {
        const target = prev.prospects.find((p) => p.id === prospectId);
        if (!target) return prev;
        company = target.company;
        return {
          ...prev,
          prospects: prev.prospects.map((p) =>
            p.id === prospectId ? { ...p, queued: true } : p
          ),
        };
      });
      if (company) {
        pushToast(`${company} email draft approved & queued.`, 'healthy');
      }
    },
    [pushToast]
  );

  const regenerateProspectDraft = useCallback(
    async (prospectId: string) => {
      const p = state.prospects.find((item) => item.id === prospectId);
      if (!p) return;

      setIsBusy((prev) => ({ ...prev, outreachId: prospectId }));
      const payload = {
        prospectId: p.id,
        company: p.company,
        contactName: p.contactName,
        contactTitle: p.contactTitle,
        buyingSignal: p.buyingSignal,
        pod: p.pod,
        estValue: p.estValue,
        serviceAvgEffectiveRate: p.pod === 'cro' ? 155 : 53,
        podProjectedUtilization30d: p.pod === 'cro' ? 62 : 104,
        minGreenlitRateUsd: state.thresholds.minGreenlitRate,
        maxPodUtilizationPct: state.thresholds.maxPodUtilizationPct,
        benchmarkClientName: 'Solis Roasters',
      };

      try {
        const res = await fetch('/api/generate-outreach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.status === 409) {
          const err = await res.json();
          pushToast(err.error || 'Blocked by Capacity-Margin Gate.', 'bleeding');
          return;
        }
        const data = res.ok ? await res.json() : fallbackGenerateOutreach(payload);
        setState((prev) => ({
          ...prev,
          prospects: prev.prospects.map((item) =>
            item.id === prospectId
              ? { ...item, emailSubject: data.subject, emailBody: data.body }
              : item
          ),
        }));
        pushToast(
          `Draft refreshed for ${p.company} (${data.aiSource === 'live' ? 'Live Gemini' : 'Local Fallback'}).`,
          'healthy'
        );
      } catch {
        const data = fallbackGenerateOutreach(payload);
        setState((prev) => ({
          ...prev,
          prospects: prev.prospects.map((item) =>
            item.id === prospectId
              ? { ...item, emailSubject: data.subject, emailBody: data.body }
              : item
          ),
        }));
        pushToast(`Draft refreshed for ${p.company} (local fallback).`, 'healthy');
      } finally {
        setIsBusy((prev) => ({ ...prev, outreachId: null }));
      }
    },
    [state.prospects, state.thresholds, pushToast]
  );

  const updateProspectEmail = useCallback(
    (prospectId: string, subject: string, body: string) => {
      setState((prev) => ({
        ...prev,
        prospects: prev.prospects.map((p) =>
          p.id === prospectId ? { ...p, emailSubject: subject, emailBody: body } : p
        ),
      }));
      pushToast('Outbound draft updated.');
    },
    [pushToast]
  );

  const updateClientMemo = useCallback(
    (clientId: string, memo: string) => {
      setState((prev) => ({
        ...prev,
        clients: prev.clients.map((c) =>
          c.id === clientId ? { ...c, renewalMemo: memo } : c
        ),
      }));
      pushToast('Renewal playbook memo saved.', 'healthy');
    },
    [pushToast]
  );

  const parseAndAddClientSow = useCallback(
    async (clientId: string, docName: string, rawText: string) => {
      const client = state.clients.find((c) => c.id === clientId);
      if (!client) return;

      setIsBusy((prev) => ({ ...prev, sow: true }));
      const payload = {
        clientId,
        clientName: client.name,
        documentName: docName.trim() || `${client.name.replace(/\s+/g, '_')}_Addendum.pdf`,
        rawText: rawText.trim(),
      };

      let result;
      try {
        const res = await fetch('/api/parse-sow', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        result = res.ok ? await res.json() : fallbackParseSow(payload);
      } catch {
        result = fallbackParseSow(payload);
      } finally {
        setIsBusy((prev) => ({ ...prev, sow: false }));
      }

      const newClauses: SowClause[] = result.clauses.map(
        (cl: Omit<SowClause, 'id' | 'status'>, idx: number) => ({
          ...cl,
          id: `${clientId}-parsed-${Date.now()}-${idx}`,
          status: 'Active' as const,
          hourlyRate: 130,
        })
      );

      setState((prev) => ({
        ...prev,
        clients: prev.clients.map((c) =>
          c.id === clientId
            ? {
                ...c,
                sowDocument: result.documentName || c.sowDocument,
                clauses: [...c.clauses, ...newClauses],
                timeline: [
                  {
                    id: `sow-${Date.now()}`,
                    timestamp: 'Just now',
                    source: 'Drive',
                    title: `Parsed ${newClauses.length} new SOW clause${newClauses.length === 1 ? '' : 's'}`,
                    detail: `Indexed from ${result.documentName}`,
                    tone: 'healthy',
                  },
                  ...c.timeline,
                ],
              }
            : c
        ),
      }));

      pushToast(
        `Parsed ${newClauses.length} clause(s) into ${client.name} SOW (${result.aiSource === 'live' ? 'Live Gemini' : 'Local Fallback'}).`,
        'healthy'
      );
    },
    [state.clients, pushToast]
  );

  const syncIntegration = useCallback(
    (integrationId: string) => {
      setState((prev) => ({
        ...prev,
        integrations: prev.integrations.map((i) =>
          i.id === integrationId ? { ...i, syncing: true } : i
        ),
      }));
      window.setTimeout(() => {
        setState((prev) => ({
          ...prev,
          integrations: prev.integrations.map((i) =>
            i.id === integrationId
              ? { ...i, syncing: false, lastSynced: 'Synced just now' }
              : i
          ),
        }));
        pushToast('Passive sync completed.', 'healthy');
      }, 450);
    },
    [pushToast]
  );

  const toggleIntegrationConnection = useCallback(
    (integrationId: string) => {
      setState((prev) => ({
        ...prev,
        integrations: prev.integrations.map((i) =>
          i.id === integrationId ? { ...i, connected: !i.connected } : i
        ),
      }));
      pushToast('Channel connection updated.');
    },
    [pushToast]
  );

  const updateThresholds = useCallback(
    (patch: Partial<ThresholdSettings>) => {
      setState((prev) => ({
        ...prev,
        thresholds: { ...prev.thresholds, ...patch },
      }));
    },
    []
  );

  const addContractor = useCallback(
    (name: string) => {
      const cleaned = name.trim();
      if (!cleaned) return;
      setState((prev) => ({
        ...prev,
        contractors: [
          ...prev.contractors,
          { id: `c-${Date.now()}`, name: cleaned, role: 'Contractor', cost: 0 },
        ],
        team: [
          ...prev.team,
          {
            id: `t-${Date.now()}`,
            name: cleaned,
            role: 'Contractor — Rotating Seat',
            isContractor: true,
            seatCost: 0,
          },
        ],
      }));
      pushToast(`Added ${cleaned} at $0/mo (Flat Overlay Plan).`, 'healthy');
    },
    [pushToast]
  );

  const removeContractor = useCallback((id: string) => {
    setState((prev) => {
      const target = prev.contractors.find((c) => c.id === id);
      return {
        ...prev,
        contractors: prev.contractors.filter((c) => c.id !== id),
        team: target
          ? prev.team.filter((t) => !(t.isContractor && t.name === target.name))
          : prev.team,
      };
    });
  }, []);

  const setSelectedClientId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, selectedClientId: id }));
    if (window.location.pathname.startsWith('/clients')) {
      window.history.pushState({}, '', `/clients/${id}`);
    }
  }, []);

  const setSelectedScopeId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, selectedScopeId: id }));
  }, []);

  const setSelectedDeliverableId = useCallback((id: string) => {
    setState((prev) => ({ ...prev, selectedDeliverableId: id }));
  }, []);

  const completeOnboarding = useCallback(
    (patch: {
      agencyName?: string;
      teamSize?: OnboardingState['teamSize'];
      primaryPain?: OnboardingState['primaryPain'];
      firstSowLabel?: string;
      targetRoute?: RouteId;
    }) => {
      const nextRoute = patch.targetRoute || 'scope-firewall';
      setState((prev) => ({
        ...prev,
        onboarding: {
          ...prev.onboarding,
          completed: true,
          agencyName: patch.agencyName?.trim() || prev.onboarding.agencyName,
          teamSize: patch.teamSize || prev.onboarding.teamSize,
          primaryPain: patch.primaryPain || prev.onboarding.primaryPain,
          firstSowLabel: patch.firstSowLabel || prev.onboarding.firstSowLabel,
          checklistDismissed: false,
          completedSteps: {
            ...prev.onboarding.completedSteps,
            setup: true,
          },
        },
      }));
      setRouteState(nextRoute);
      const nextPath = routeToPath(nextRoute, state.selectedClientId);
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath);
      }
      pushToast(
        `Welcome to Plumb — start by reviewing your flagged scope requests.`,
        'healthy'
      );
    },
    [pushToast, state.selectedClientId]
  );

  const dismissChecklist = useCallback(() => {
    setState((prev) => ({
      ...prev,
      onboarding: {
        ...prev.onboarding,
        checklistDismissed: true,
      },
    }));
  }, []);

  const reopenOnboarding = useCallback(() => {
    setRouteState('onboarding');
    if (window.location.pathname !== '/onboarding') {
      window.history.pushState({}, '', '/onboarding');
    }
  }, []);

  const resetDemoData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_PLUMB_STATE);
    setRouteState('scope-firewall');
    if (window.location.pathname !== '/firewall') {
      window.history.pushState({}, '', '/firewall');
    }
    pushToast('Demo reset to Northstar Creative baseline ($49k/mo · 11.4% net margin).');
  }, [pushToast]);

  const value: PlumbContextValue = {
    state,
    route,
    aiStatus,
    isBusy,
    setRoute,
    navigatePath,
    navigateToClient,
    navigateToScope,
    navigateToAudit,
    metrics,
    toasts,
    dismissToast,
    pushToast,
    simulateModalOpen,
    simulateDefaultChannel,
    openSimulateModal: (ch = 'WhatsApp') => {
      setSimulateDefaultChannel(ch);
      setSimulateModalOpen(true);
    },
    closeSimulateModal: () => setSimulateModalOpen(false),
    refreshBrief,
    approveAndSendScope,
    absorbAsGoodwill,
    dismissScopeAsInScope,
    updateScopeDraft,
    simulateIncomingMessage,
    sendDeliverablePing,
    postTeamReply,
    setCroRetainerSlider,
    toggleQueueProspect,
    regenerateProspectDraft,
    updateProspectEmail,
    updateClientMemo,
    parseAndAddClientSow,
    syncIntegration,
    toggleIntegrationConnection,
    updateThresholds,
    addContractor,
    removeContractor,
    setSelectedClientId,
    setSelectedScopeId,
    setSelectedDeliverableId,
    completeOnboarding,
    dismissChecklist,
    reopenOnboarding,
    resetDemoData,
  };

  return <PlumbContext.Provider value={value}>{children}</PlumbContext.Provider>;
};

export function usePlumb() {
  const ctx = useContext(PlumbContext);
  if (!ctx) {
    throw new Error('usePlumb must be used inside PlumbProvider');
  }
  return ctx;
}
