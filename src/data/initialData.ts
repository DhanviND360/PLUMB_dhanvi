import { PlumbState } from '../types/plumb';

export const INITIAL_PLUMB_STATE: PlumbState = {
  onboarding: {
    completed: false,
    agencyName: 'Northstar Creative',
    teamSize: '6–15',
    primaryPain: 'scope_creep',
    firstSowLabel: 'Kestrel_Launch_SOW_2026.pdf',
    checklistDismissed: false,
    completedSteps: {
      setup: false,
      reviewedScope: false,
      simulatedAsk: false,
      viewedProfit: false,
    },
  },
  selectedClientId: 'kestrel-labs',
  selectedScopeId: 'scope-1',
  selectedDeliverableId: 'deliv-1',
  croRetainerSlider: 1,
  activeBriefRevision: 1,
  briefLastRefreshed: 'Dec 28 · 08:00 AM',
  thresholds: {
    autoFlagDriftUsd: 250,
    minGreenlitRate: 120,
    maxPodUtilizationPct: 80,
    draftOnlyGuardrail: true,
  },
  guruMemo: {
    generatedAt: 'Dec 28 · 08:00 AM',
    headline:
      'Net margin sits at 11.4% ($5,610/mo) — approving $6,400 in pending change orders lifts it to 21.7%.',
    bullets: [
      {
        severity: 'critical',
        text: 'Kestrel Labs effective rate dropped to $53/hr (-$500 monthly gross profit) from 90 unbilled revision hrs. Approve $4,800 in flagged change orders and reprice at renewal (48d).',
        metric: '$53/hr',
        actionLabel: 'Review Firewall',
        targetRoute: '/firewall',
      },
      {
        severity: 'warning',
        text: 'Meridian FinTech “Onboarding v3 Flow” says In Review (80%), yet Figma shows 0 edits in 72h. Targeted check-in queued for Rohan Nair.',
        metric: '72h silent',
        actionLabel: 'Open Audit',
        targetRoute: '/supervisor',
      },
      {
        severity: 'opportunity',
        text: 'Solis Roasters (E-com CRO & Email) earns $155/hr (64.6% margin) and opens 42 hrs/wk in 21 days. 4 signal-matched outreach drafts are GREENLIT.',
        metric: '$155/hr',
        actionLabel: 'Open Growth Gate',
        targetRoute: '/growth',
      },
      {
        severity: 'warning',
        text: '90-day Unbilled Goodwill Ledger holds $11,250 in absorbed favors across Kestrel, Brampton, and Meridian. Enforce draft-only change orders before work starts.',
        metric: '$11,250',
        actionLabel: 'View Profit Guru',
        targetRoute: '/profit',
      },
      {
        severity: 'opportunity',
        text: 'Verve Health renews in 64 days at 56.6% gross margin ($127/hr) — pitch the pre-drafted +$2,000/mo CRO add-on.',
        metric: '+$2,000/mo',
        actionLabel: 'Open Dossier',
        targetRoute: '/clients/verve-health',
      },
    ],
    aiSource: 'fallback',
  },
  team: [
    { id: 't-1', name: 'Aarav Mehta', role: 'Founder / Creative Director', isContractor: false, seatCost: 0 },
    { id: 't-2', name: 'Maya Lin', role: 'Lead Brand & Webflow Designer', isContractor: false, seatCost: 0 },
    { id: 't-3', name: 'Rohan Nair', role: 'Product Designer', isContractor: false, seatCost: 0 },
    { id: 't-4', name: 'Liam Brooks', role: 'Full-Stack / Webflow Dev', isContractor: false, seatCost: 0 },
    { id: 't-5', name: 'Dev Patel', role: 'Contractor — Short-form Video Editor', isContractor: true, seatCost: 0 },
    { id: 't-6', name: 'Priya Sharma', role: 'CRO & Lifecycle Strategist', isContractor: false, seatCost: 0 },
    { id: 't-7', name: 'Chloe Reed', role: 'Paid Social Buyer', isContractor: false, seatCost: 0 },
    { id: 't-8', name: 'Samir Rao', role: 'Account Ops', isContractor: false, seatCost: 0 },
    { id: 't-9', name: 'Noah Kim', role: 'Contractor — Motion Graphics', isContractor: true, seatCost: 0 },
  ],
  contractors: [
    { id: 'c-1', name: 'Dev Patel', role: 'Short-form Video Editor', cost: 0 },
    { id: 'c-2', name: 'Noah Kim', role: 'Motion Graphics', cost: 0 },
  ],
  goodwillLedger: [
    {
      id: 'gw-1',
      clientId: 'kestrel-labs',
      clientName: 'Kestrel Labs',
      date: 'Dec 12, 2026',
      description: 'Extra Series A teaser landing section (2 rounds)',
      hours: 22,
      dollarValue: 2860,
      sourceChannel: 'Slack',
    },
    {
      id: 'gw-2',
      clientId: 'kestrel-labs',
      clientName: 'Kestrel Labs',
      date: 'Nov 19, 2026',
      description: 'Investor data-room slide polish & charts',
      hours: 18,
      dollarValue: 2340,
      sourceChannel: 'Gmail',
    },
    {
      id: 'gw-3',
      clientId: 'kestrel-labs',
      clientName: 'Kestrel Labs',
      date: 'Oct 28, 2026',
      description: 'Unbilled Loom demo cuts & social stills',
      hours: 13,
      dollarValue: 1700,
      sourceChannel: 'WhatsApp',
    },
    {
      id: 'gw-4',
      clientId: 'brampton-home',
      clientName: 'Brampton Home',
      date: 'Dec 04, 2026',
      description: 'Black Friday static ad banner resizes (12 sizes)',
      hours: 12,
      dollarValue: 1560,
      sourceChannel: 'WhatsApp',
    },
    {
      id: 'gw-5',
      clientId: 'brampton-home',
      clientName: 'Brampton Home',
      date: 'Nov 08, 2026',
      description: 'Extra UGC hook variants prior to launch',
      hours: 10,
      dollarValue: 1290,
      sourceChannel: 'WhatsApp',
    },
    {
      id: 'gw-6',
      clientId: 'meridian-fintech',
      clientName: 'Meridian FinTech',
      date: 'Oct 22, 2026',
      description: 'Regulatory copy layout reshuffle',
      hours: 11.5,
      dollarValue: 1500,
      sourceChannel: 'Slack',
    },
  ],
  integrations: [
    {
      id: 'int-wa',
      name: 'WhatsApp Business',
      shortLabel: 'WA',
      category: 'Client Messaging',
      accessMode: 'Draft-Only',
      connected: true,
      metricLabel: '142 threads',
      lastSynced: 'Synced 2m ago',
    },
    {
      id: 'int-gmail',
      name: 'Gmail',
      shortLabel: 'Gmail',
      category: 'Client Messaging',
      accessMode: 'Draft-Only',
      connected: true,
      metricLabel: '318 threads',
      lastSynced: 'Synced 4m ago',
    },
    {
      id: 'int-slack',
      name: 'Slack',
      shortLabel: 'Slack',
      category: 'Team & Shared Channels',
      accessMode: 'Draft-Only',
      connected: true,
      metricLabel: '19 channels',
      lastSynced: 'Synced 1m ago',
    },
    {
      id: 'int-drive',
      name: 'Google Drive (SOW PDFs)',
      shortLabel: 'Drive',
      category: 'Contracts & Artifacts',
      accessMode: 'Read-Only',
      connected: true,
      metricLabel: '12 clauses · 5 PDFs',
      lastSynced: 'Synced 14m ago',
    },
    {
      id: 'int-figma',
      name: 'Figma',
      shortLabel: 'Figma',
      category: 'Design Telemetry',
      accessMode: 'Read-Only',
      connected: true,
      metricLabel: '64 files',
      lastSynced: 'Synced 6m ago',
    },
    {
      id: 'int-github',
      name: 'GitHub',
      shortLabel: 'GitHub',
      category: 'Engineering Telemetry',
      accessMode: 'Read-Only',
      connected: true,
      metricLabel: '11 repos',
      lastSynced: 'Synced 9m ago',
    },
  ],
  clients: [
    {
      id: 'kestrel-labs',
      name: 'Kestrel Labs',
      retainerType: 'B2B Launch Retainer',
      fee: 10500,
      contractedHours: 110,
      reconstructedHours: 200,
      laborRatePerHour: 55,
      figmaEdits: 412,
      driveRevisions: 48,
      gitCommits: 86,
      emailThreads: 64,
      slackWaExchanges: 78,
      threadsCount: 142,
      renewalDays: 48,
      goodwill90d: 6900,
      sowDocument: 'Kestrel_Launch_SOW_2026.pdf',
      contactName: 'Maya Chen',
      contactRole: 'VP Marketing, Kestrel Labs',
      contactEmail: 'maya@kestrellabs.io',
      status: 'Bleeding',
      renewalBadge: 'REPRICE REQUIRED',
      renewalRecommendation:
        'Raise retainer 24% ($10,500 → $13,000/mo) or cap revisions at 2 rounds.',
      renewalEvidence: 'Evidence: $6,900 absorbed value across 90 days',
      renewalActionLabel: 'Open Draft Renewal Memo',
      renewalMemo: `Subject: Q1 Retainer Renewal & Scope Alignment — Kestrel Labs

Hi Maya,

As we head into our renewal (48 days out), I pulled a delivery recap from the last 90 days so we can structure Q1 cleanly.

Over the past quarter, our team shipped your brand refresh, design system, and launch assets while absorbing $6,900 in out-of-scope microsite, deck, and revision work (roughly 90 extra hours across 412 Figma updates and 142 threads).

To keep momentum high without cutting corners, we're proposing two clean options:
1. Expanded Launch Retainer: $13,000/mo (includes 4 revision rounds + 1 bonus sprint page/mo)
2. Focused Base Retainer: $10,500/mo (strictly capped at 2 revision rounds per SOW §4.2, with extra microsites or decks billed as fixed change orders)

Happy to walk through either option on Thursday's call.

Best,
Aarav Mehta
Northstar Creative`,
      clauses: [
        {
          id: 'k-4-1',
          section: '§4.1',
          page: 5,
          title: 'Core Brand & Design System',
          summary: 'Core brand refresh, typography system, and Figma component library.',
          verbatim:
            'Base engagement includes core brand identity refresh, typography scale, color tokens, and a shared Figma component library delivered across 3 sprint milestones.',
          status: 'Active',
          limitValue: '3 milestones',
          excludedItems: ['custom illustrations', '3D assets'],
          keywords: ['brand', 'typography', 'component', 'figma', 'token'],
        },
        {
          id: 'k-4-2',
          section: '§4.2',
          page: 6,
          title: 'Marketing Pages & Microsite Exclusions',
          summary:
            '1 primary marketing page & 2 revision rounds. Extra microsites billed at $130/hr or fixed CO.',
          verbatim:
            'Launch scope includes 1 primary marketing page and 2 revision rounds. Additional pages, localized variants (e.g., German/EU), or custom microsites require written approval at $130/hr or fixed change order.',
          status: 'Triggered',
          limitValue: '1 page · 2 revisions',
          excludedItems: ['microsite', 'extra page', 'german', 'localization', 'landing page'],
          hourlyRate: 130,
          keywords: ['microsite', 'landing page', 'extra page', 'investor', 'demo', 'german', 'localized'],
        },
        {
          id: 'k-5-1',
          section: '§5.1',
          page: 8,
          title: 'Decks, Video & Custom Integrations',
          summary:
            'Investor deck overhauls, promo videos, and custom CRM/HubSpot webhooks excluded from base retainer.',
          verbatim:
            'Investor pitch deck overhauls, promo video production, and custom CRM/HubSpot/Salesforce webhook integrations are excluded from the base launch retainer and quoted separately at $130/hr (est. 18.5 hrs minimum).',
          status: 'Triggered',
          limitValue: 'Excluded',
          excludedItems: ['investor deck', 'deck overhaul', 'promo video', 'hubspot', 'webhook', 'salesforce'],
          hourlyRate: 130,
          keywords: ['deck', 'overhaul', 'promo', 'video', 'hubspot', 'webhook', 'crm', 'salesforce', 'integration'],
        },
        {
          id: 'k-6-0',
          section: '§6.0',
          page: 10,
          title: 'Billing & Scope Notice Terms',
          summary:
            'Net-15 invoicing on 1st of month; 30-day written notice required for scope adjustments.',
          verbatim:
            'Invoices are issued on the 1st of each calendar month on Net-15 payment terms. Either party must provide 30-day written notice for recurring scope adjustments.',
          status: 'Active',
          limitValue: 'Net-15',
          excludedItems: [],
          keywords: ['invoice', 'payment', 'notice', 'renewal', 'terms'],
        },
      ],
      timeline: [
        {
          id: 'kt-1',
          timestamp: 'Dec 28 · 09:41 AM',
          source: 'Gmail',
          title: 'Out-of-scope microsite requested',
          detail:
            'Maya Chen asked for an extra investor demo microsite landing page (flagged vs SOW §4.2 · $2,400).',
          tone: 'bleeding',
        },
        {
          id: 'kt-2',
          timestamp: 'Dec 26 · 04:18 PM',
          source: 'Slack',
          title: 'Custom investor deck overhaul asked',
          detail:
            'Devon Park requested a full 24-slide Series A investor deck overhaul (flagged vs SOW §5.1 · $2,400).',
          tone: 'bleeding',
        },
        {
          id: 'kt-3',
          timestamp: 'Dec 24 · 11:05 AM',
          source: 'Drive',
          title: 'Q1 Launch Deck stalled 96h',
          detail:
            'No slide edits detected on Kestrel_Q1_Launch_Deck since Dec 24; due Friday.',
          tone: 'watch',
        },
        {
          id: 'kt-4',
          timestamp: 'Dec 22 · 06:30 PM',
          source: 'Figma',
          title: 'Hero typography options exported',
          detail: '48 component adjustments merged across launch page frames.',
          tone: 'healthy',
        },
      ],
    },
    {
      id: 'brampton-home',
      name: 'Brampton Home',
      retainerType: 'Paid Social & Creative',
      fee: 8500,
      contractedHours: 95,
      reconstructedHours: 120,
      laborRatePerHour: 55,
      figmaEdits: 184,
      driveRevisions: 31,
      gitCommits: 12,
      emailThreads: 34,
      slackWaExchanges: 60,
      threadsCount: 94,
      renewalDays: 79,
      goodwill90d: 2850,
      sowDocument: 'Brampton_Retainer_2026.pdf',
      contactName: 'Claire Vance',
      contactRole: 'Marketing Lead, Brampton Home',
      contactEmail: 'claire@bramptonhome.com',
      status: 'At Risk',
      renewalBadge: 'MONITOR',
      renewalRecommendation:
        'Tighten monthly UGC reel cap from flexible to 8 deliverables max.',
      renewalEvidence: 'Evidence: $2,850 goodwill absorbed in 90 days',
      renewalActionLabel: 'Open Draft Renewal Memo',
      renewalMemo: `Subject: Brampton Home — Q1 Paid Social Creative Scope

Hi Claire,

Ahead of renewal (79 days out), we reviewed holiday production volume. To protect turnaround speed and avoid rush fees, we recommend locking the base tier at 8 reel cuts/month with additional holiday hook packs quoted at $400/variant.

Best,
Aarav Mehta
Northstar Creative`,
      clauses: [
        {
          id: 'b-2-1',
          section: '§2.1',
          page: 3,
          title: 'Monthly UGC Reel Cap',
          summary: 'Monthly deliverable cap: 8 edited UGC short-form video reels.',
          verbatim:
            'Retainer includes up to 8 edited UGC video reels per calendar month (15–45 seconds each). Extra variants or rush holiday hooks are billed at $400 per reel ($1,600 per 4-pack).',
          status: 'Triggered',
          limitValue: '8 reels/mo',
          excludedItems: ['extra reels', 'holiday hooks', '4-pack', 'rush edits'],
          hourlyRate: 130,
          keywords: ['ugc', 'reel', 'variant', 'holiday', 'video', 'hook', 'cut'],
        },
        {
          id: 'b-3-4',
          section: '§3.4',
          page: 5,
          title: 'Raw Footage & Legal Licensing SLA',
          summary:
            'Production SLA pauses when raw footage or music licensing exceeds 48h.',
          verbatim:
            'Production SLA pauses if client raw footage delivery or legal music licensing sign-off exceeds 48 business hours from request.',
          status: 'Active',
          limitValue: '48h SLA',
          excludedItems: [],
          keywords: ['legal', 'music', 'license', 'raw footage', 'footage'],
        },
      ],
      timeline: [
        {
          id: 'bt-1',
          timestamp: 'Dec 27 · 03:20 PM',
          source: 'WhatsApp',
          title: '4 extra UGC reel variants requested',
          detail:
            'Claire Vance asked for 4 extra holiday hook reels by Thursday (flagged vs §2.1 · $1,600).',
          tone: 'bleeding',
        },
        {
          id: 'bt-2',
          timestamp: 'Dec 25 · 10:12 AM',
          source: 'Gmail',
          title: 'Client raw footage lag (3 days)',
          detail: 'Waiting on Brampton marketing/legal team for raw footage license.',
          tone: 'watch',
        },
      ],
    },
    {
      id: 'meridian-fintech',
      name: 'Meridian FinTech',
      retainerType: 'Product Design Sprint',
      fee: 11500,
      contractedHours: 120,
      reconstructedHours: 125,
      laborRatePerHour: 55,
      figmaEdits: 260,
      driveRevisions: 22,
      gitCommits: 54,
      emailThreads: 28,
      slackWaExchanges: 40,
      threadsCount: 68,
      renewalDays: 112,
      goodwill90d: 1500,
      sowDocument: 'Meridian_Product_SOW.pdf',
      contactName: 'David Okafor',
      contactRole: 'VP Product, Meridian FinTech',
      contactEmail: 'david@meridianfintech.io',
      status: 'Watch',
      renewalBadge: 'MONITOR',
      renewalRecommendation:
        'Introduce async Friday Loom checkpoint to shorten review cycles.',
      renewalEvidence: 'Evidence: $92/hr effective rate · 40.2% net margin',
      renewalActionLabel: 'Open Draft Renewal Memo',
      renewalMemo: `Subject: Meridian FinTech — Product Sprint Cadence Check

Hi David,

We're tracking solidly at 40.2% margin on your product design retainer. To clear the review bottleneck we saw on Onboarding v3, let's lock a Tuesday compliance copy freeze so engineering stays unblocked.

Best,
Aarav Mehta
Northstar Creative`,
      clauses: [
        {
          id: 'm-1-2',
          section: '§1.2',
          page: 2,
          title: 'Active Flow Sprint Limit',
          summary: 'Core product UX sprints capped at 1 active flow per week.',
          verbatim:
            'Design retainer covers 1 active product flow per sprint week, inclusive of Figma prototypes and developer handoff notes.',
          status: 'Active',
          limitValue: '1 flow/week',
          excludedItems: ['parallel flows', 'native iOS build'],
          keywords: ['onboarding', 'flow', 'prototype', 'handoff', 'ux'],
        },
        {
          id: 'm-3-1',
          section: '§3.1',
          page: 4,
          title: 'Compliance Copy Dependency',
          summary:
            'Client supplies regulatory & compliance copy prior to final design review.',
          verbatim:
            'Meridian FinTech supplies final regulatory and compliance copy prior to high-fidelity review stages.',
          status: 'Active',
          limitValue: 'Client prerequisite',
          excludedItems: ['legal copywriting'],
          keywords: ['copy', 'compliance', 'regulatory', 'review'],
        },
      ],
      timeline: [
        {
          id: 'mt-1',
          timestamp: 'Dec 26 · 10:14 AM',
          source: 'Slack',
          title: 'Onboarding v3 marked In Review (80%)',
          detail: 'Rohan Nair updated status in #meridian-delivery; 0 Figma edits in 72h.',
          tone: 'watch',
        },
        {
          id: 'mt-2',
          timestamp: 'Dec 23 · 04:02 PM',
          source: 'Figma',
          title: 'Last frame modified',
          detail: 'KYC verification step prototypes updated.',
          tone: 'neutral',
        },
      ],
    },
    {
      id: 'verve-health',
      name: 'Verve Health',
      retainerType: 'Brand & Webflow',
      fee: 9500,
      contractedHours: 80,
      reconstructedHours: 75,
      laborRatePerHour: 55,
      figmaEdits: 118,
      driveRevisions: 14,
      gitCommits: 39,
      emailThreads: 19,
      slackWaExchanges: 22,
      threadsCount: 41,
      renewalDays: 64,
      goodwill90d: 0,
      sowDocument: 'Verve_Web_SOW_2026.pdf',
      contactName: 'Elena Rostova',
      contactRole: 'Head of Growth, Verve Health',
      contactEmail: 'elena@vervehealth.co',
      status: 'Healthy',
      renewalBadge: 'EXPANSION READY',
      renewalRecommendation:
        'Pitch +$2,000/mo CRO add-on (margin 56.6%, high trust score).',
      renewalEvidence: 'Evidence: $127/hr effective rate · 0 scope disputes',
      renewalActionLabel: 'Open Expansion Email',
      renewalMemo: `Subject: Expanding Webflow Growth — Verve Health CRO Add-on

Hi Elena,

With the new Webflow pricing page published ahead of schedule and zero revision overrun, your conversion foundation is in great shape.

We have 1 slot opening in mid-January for our +$2,000/mo CRO & A/B Testing sprint add-on (2 conversion experiments/month + analytics debrief). Given your upcoming Q1 traffic push, let me know if you'd like me to hold that slot.

Best,
Aarav Mehta
Northstar Creative`,
      clauses: [
        {
          id: 'v-2-0',
          section: '§2.0',
          page: 3,
          title: 'Webflow CMS & Pricing Updates',
          summary:
            'Webflow marketing site updates, pricing comparison tables, and QA.',
          verbatim:
            'Monthly retainer covers Webflow CMS updates, pricing table comparisons, and responsive QA across desktop and mobile viewports.',
          status: 'Active',
          limitValue: 'Included',
          excludedItems: ['custom backend auth', 'HIPAA portal'],
          keywords: ['webflow', 'pricing', 'comparison', 'table', 'qa'],
        },
        {
          id: 'v-4-1',
          section: '§4.1',
          page: 6,
          title: 'Optional CRO Sprint Expansion',
          summary: 'A/B testing and conversion experiments priced at +$2,000/mo add-on.',
          verbatim:
            'Structured conversion rate optimization (CRO) experiments and funnel instrumentation are available as a +$2,000/mo retainer add-on.',
          status: 'Active',
          limitValue: '+$2,000/mo',
          excludedItems: ['paid media spend'],
          keywords: ['cro', 'experiment', 'funnel', 'ab test'],
        },
      ],
      timeline: [
        {
          id: 'vt-1',
          timestamp: 'Dec 28 · 04:00 AM',
          source: 'Figma',
          title: 'Webflow Pricing Page synced',
          detail: 'Drive and Figma artifacts synced and verified published.',
          tone: 'healthy',
        },
      ],
    },
    {
      id: 'solis-roasters',
      name: 'Solis Roasters',
      retainerType: 'E-com CRO & Email',
      fee: 9000,
      contractedHours: 65,
      reconstructedHours: 58,
      laborRatePerHour: 55,
      figmaEdits: 74,
      driveRevisions: 9,
      gitCommits: 46,
      emailThreads: 12,
      slackWaExchanges: 16,
      threadsCount: 28,
      renewalDays: 95,
      goodwill90d: 0,
      sowDocument: 'Solis_CRO_Retainer_2026.pdf',
      contactName: 'Marco Alvarez',
      contactRole: 'Founder, Solis Roasters',
      contactEmail: 'marco@solisroasters.com',
      status: 'Healthy',
      renewalBadge: 'HEALTHY',
      renewalRecommendation:
        'Use Solis as the #1 benchmark case study for greenlit outbound.',
      renewalEvidence: 'Evidence: $155/hr effective rate · 64.6% net margin',
      renewalActionLabel: 'Open Draft Renewal Memo',
      renewalMemo: `Subject: Q1 Checkout CRO Roadmap — Solis Roasters

Hi Marco,

Checkout CRO Test B hit QA with 14 commits cleanly shipped. Ready to share the early uplift read on Monday.

Best,
Aarav Mehta
Northstar Creative`,
      clauses: [
        {
          id: 's-1-1',
          section: '§1.1',
          page: 2,
          title: 'Shopify CRO & Klaviyo Core Scope',
          summary:
            '2 Shopify Plus CRO tests & 4 Klaviyo lifecycle email flows per month.',
          verbatim:
            'Monthly CRO retainer delivers 2 A/B storefront experiments and 4 Klaviyo retention flows with bi-weekly revenue attribution reporting.',
          status: 'Active',
          limitValue: '2 tests · 4 flows',
          excludedItems: ['custom ERP sync'],
          keywords: ['shopify', 'checkout', 'cro', 'klaviyo', 'email'],
        },
        {
          id: 's-2-4',
          section: '§2.4',
          page: 4,
          title: 'Turnaround SLA',
          summary: 'Standard 72h experiment QA turnaround with zero rush surcharge.',
          verbatim:
            'Approved storefront experiments enter QA within 72 business hours of copy sign-off.',
          status: 'Active',
          limitValue: '72h SLA',
          excludedItems: ['weekend deployments'],
          keywords: ['qa', 'turnaround', 'sla', 'weekend'],
        },
      ],
      timeline: [
        {
          id: 'st-1',
          timestamp: 'Dec 28 · 06:45 AM',
          source: 'GitHub',
          title: 'Checkout CRO Test B ready for QA',
          detail: '14 commits pushed 3h ago by Priya Sharma.',
          tone: 'healthy',
        },
      ],
    },
  ],
  scopeMessages: [
    {
      id: 'scope-1',
      clientId: 'kestrel-labs',
      clientName: 'Kestrel Labs',
      senderName: 'Maya Chen',
      senderRole: 'VP Marketing, Kestrel Labs',
      senderEmail: 'maya@kestrellabs.io',
      channel: 'Gmail',
      timestamp: '09:41 AM',
      subject: 'Re: Q1 Launch Assets',
      preview:
        'Also, could your team whip up an extra microsite landing page for our investor demo?',
      bodyBefore:
        'Morning team — thanks for sending over the updated hero typography options. Those look clean and ready for internal review.',
      bodyHighlight:
        'Also, could your team whip up an extra microsite landing page for our investor demo next Tuesday?',
      bodyAfter: 'Let me know if you need the pitch deck slides to pull copy from.',
      classification: 'OUT_OF_SCOPE',
      driftConfidence: 94,
      quoteReason:
        'Adds an extra standalone microsite outside Kestrel_Launch_SOW_2026.pdf §4.2 (1 primary marketing page).',
      quoteAmount: 2400,
      estimatedHours: 18.5,
      hourlyRate: 130,
      sowDoc: 'Kestrel_Launch_SOW_2026.pdf',
      sowClauseSection: 'Section 4.2',
      sowClausePage: 6,
      sowClauseQuote:
        '“Launch scope includes 1 primary marketing page and 2 revision rounds. Additional pages, localized variants (e.g., German/EU), or custom microsites require written approval at $130/hr or fixed change order.”',
      draftReply: `Hi Maya,

Glad the hero typography options hit the mark.

We'd be happy to build the extra investor demo microsite landing page for Tuesday. Since our current launch agreement covers 1 primary marketing page (SOW §4.2), an additional microsite is scoped as a fixed $2,400 change order (18.5 hrs).

Reply "approved" and we'll slot this into today's sprint immediately.

Best,
Northstar Creative`,
      status: 'pending',
    },
    {
      id: 'scope-2',
      clientId: 'brampton-home',
      clientName: 'Brampton Home',
      senderName: 'Claire Vance',
      senderRole: 'Marketing Lead, Brampton Home',
      senderEmail: 'claire@bramptonhome.com',
      channel: 'WhatsApp',
      timestamp: 'Yesterday',
      subject: 'Holiday UGC Hook Reels',
      preview:
        'Can we get 4 extra UGC reel variants cut with the new holiday hooks by Thursday?',
      bodyBefore:
        'Hey team! Loved the first batch of November ads — CPA dropped 18% over the weekend.',
      bodyHighlight:
        'Can we get 4 extra UGC reel variants cut with the new holiday hooks by Thursday?',
      bodyAfter: 'Happy to drop the raw B-roll folder link if you have capacity.',
      classification: 'OUT_OF_SCOPE',
      driftConfidence: 91,
      quoteReason:
        'Exceeds monthly 8-reel cap in Brampton_Retainer_2026.pdf §2.1 ($400 per extra reel).',
      quoteAmount: 1600,
      estimatedHours: 12.3,
      hourlyRate: 130,
      sowDoc: 'Brampton_Retainer_2026.pdf',
      sowClauseSection: 'Section 2.1',
      sowClausePage: 3,
      sowClauseQuote:
        '“Retainer includes up to 8 edited UGC video reels per calendar month (15–45 seconds each). Extra variants or rush holiday hooks are billed at $400 per reel ($1,600 per 4-pack).”',
      draftReply: `Hi Claire,

So glad to hear the November batch dropped CPA by 18%!

We can turn around 4 extra holiday hook UGC variants by Thursday. Since we've already delivered this month's 8 included reels (SOW §2.1), the extra 4-pack is a fixed $1,600 add-on.

Reply "approved" and we'll kick off the edit as soon as you drop the B-roll link.

Best,
Northstar Creative`,
      status: 'pending',
    },
    {
      id: 'scope-3',
      clientId: 'kestrel-labs',
      clientName: 'Kestrel Labs',
      senderName: 'Devon Park',
      senderRole: 'Head of Growth, Kestrel Labs',
      senderEmail: 'devon@kestrellabs.io',
      channel: 'Slack',
      timestamp: 'Dec 26',
      subject: '#kestrel-launch',
      preview:
        'Need a custom investor deck overhaul (24 slides + custom charts) before board prep.',
      bodyBefore:
        'Quick ask from Aarav’s call with our CEO yesterday — investors want a sharper narrative.',
      bodyHighlight:
        'Need a custom investor deck overhaul (24 slides + custom charts) before board prep.',
      bodyAfter: 'Can your team rebuild the whole deck before Friday afternoon?',
      classification: 'OUT_OF_SCOPE',
      driftConfidence: 97,
      quoteReason:
        'Investor pitch deck overhauls are explicitly excluded in Kestrel_Launch_SOW_2026.pdf §5.1.',
      quoteAmount: 2400,
      estimatedHours: 18.5,
      hourlyRate: 130,
      sowDoc: 'Kestrel_Launch_SOW_2026.pdf',
      sowClauseSection: 'Section 5.1',
      sowClausePage: 8,
      sowClauseQuote:
        '“Investor pitch deck overhauls, promo video production, and custom CRM/HubSpot/Salesforce webhook integrations are excluded from the base launch retainer and quoted separately at $130/hr (est. 18.5 hrs minimum).”',
      draftReply: `Hi Devon,

Happy to rebuild the 24-slide investor deck with custom charts before Friday.

Because investor pitch deck overhauls sit outside the base launch retainer (SOW §5.1), we've scoped this as a fixed $2,400 change order (18.5 hrs).

Reply "approved" and we'll kick off slide direction first thing tomorrow morning.

Best,
Northstar Creative`,
      status: 'pending',
    },
    {
      id: 'scope-4',
      clientId: 'verve-health',
      clientName: 'Verve Health',
      senderName: 'Elena Rostova',
      senderRole: 'Head of Growth, Verve Health',
      senderEmail: 'elena@vervehealth.co',
      channel: 'Gmail',
      timestamp: 'Dec 26',
      subject: 'Re: Webflow Pricing Table',
      preview:
        'Here is the round 2 feedback on the Webflow pricing page comparison table.',
      bodyBefore: 'Thanks for the quick staging link.',
      bodyHighlight:
        'Here is the round 2 feedback on the Webflow pricing page comparison table.',
      bodyAfter: 'Just two copy tweaks on the Enterprise row and toggling Annual as default.',
      classification: 'IN_SCOPE',
      driftConfidence: 8,
      quoteAmount: 0,
      estimatedHours: 1.5,
      hourlyRate: 130,
      sowDoc: 'Verve_Web_SOW_2026.pdf',
      sowClauseSection: 'Section 2.0',
      sowClausePage: 3,
      sowClauseQuote:
        '“Monthly retainer covers Webflow CMS updates, pricing table comparisons, and responsive QA across desktop and mobile viewports.”',
      draftReply: `Hi Elena,

Got both copy tweaks and the Annual default toggle — covered under your current Webflow retainer (§2.0). We'll push this live later today.

Best,
Northstar Creative`,
      status: 'dismissed_in_scope',
    },
    {
      id: 'scope-5',
      clientId: 'solis-roasters',
      clientName: 'Solis Roasters',
      senderName: 'Marco Alvarez',
      senderRole: 'Founder, Solis Roasters',
      senderEmail: 'marco@solisroasters.com',
      channel: 'Slack',
      timestamp: 'Dec 26',
      subject: '#solis-cro',
      preview: 'Approved the copy for Klaviyo Winback flow #3 — ready for QA.',
      bodyBefore: 'Quick green light from our ops team.',
      bodyHighlight: 'Approved the copy for Klaviyo Winback flow #3 — ready for QA.',
      bodyAfter: 'Let me know once the test send hits my inbox.',
      classification: 'IN_SCOPE',
      driftConfidence: 5,
      quoteAmount: 0,
      estimatedHours: 1.0,
      hourlyRate: 130,
      sowDoc: 'Solis_CRO_Retainer_2026.pdf',
      sowClauseSection: 'Section 1.1',
      sowClausePage: 2,
      sowClauseQuote:
        '“Monthly CRO retainer delivers 2 A/B storefront experiments and 4 Klaviyo retention flows with bi-weekly revenue attribution reporting.”',
      draftReply: `Hi Marco,

Awesome — queuing Klaviyo Winback flow #3 for QA inside this week's retainer sprint (§1.1).

Best,
Northstar Creative`,
      status: 'dismissed_in_scope',
    },
    {
      id: 'scope-6',
      clientId: 'brampton-home',
      clientName: 'Brampton Home',
      senderName: 'Claire Vance',
      senderRole: 'Marketing Lead, Brampton Home',
      senderEmail: 'claire@bramptonhome.com',
      channel: 'Gmail',
      timestamp: 'Dec 25',
      subject: 'Music License Sign-off',
      preview:
        'Still waiting on our legal team to sign off on the raw footage music license.',
      bodyBefore: 'Quick update on the raw footage cut.',
      bodyHighlight:
        'Still waiting on our legal team to sign off on the raw footage music license.',
      bodyAfter: 'I nudged them again today and will ping you once it clears.',
      classification: 'CLIENT_STALLED',
      driftConfidence: 15,
      quoteAmount: 0,
      estimatedHours: 0,
      hourlyRate: 130,
      sowDoc: 'Brampton_Retainer_2026.pdf',
      sowClauseSection: 'Section 3.4',
      sowClausePage: 5,
      sowClauseQuote:
        '“Production SLA pauses if client raw footage delivery or legal music licensing sign-off exceeds 48 business hours from request.”',
      draftReply: `Hi Claire,

Thanks for the heads up — we've paused the SLA timer on the raw footage cut per §3.4 so your delivery schedule stays protected. Send the clearance over whenever legal approves.

Best,
Northstar Creative`,
      status: 'dismissed_in_scope',
    },
  ],
  deliverables: [
    {
      id: 'deliv-1',
      clientId: 'meridian-fintech',
      clientName: 'Meridian FinTech',
      name: 'Onboarding v3 Flow',
      assignee: 'Rohan Nair',
      claimedStatus: 'In Review (80%)',
      passiveSignal: '0 Figma edits · 72h silent',
      signalIcon: 'figma',
      flag: 'Contradiction',
      actionLabel: 'Inspect & Ping',
      draftDm:
        "Rohan — Onboarding v3 says In Review, but Figma shows 0 edits in 72h and 0 Drive revisions. Blocked on copy or ready to upload?",
      dmSent: false,
      timeline: [
        {
          id: 'st-1',
          timeLabel: 'Tue 10:14 AM · Slack',
          source: 'Slack',
          description: 'Claimed “In Review (80%)” in #meridian-delivery',
          tone: 'watch',
        },
        {
          id: 'st-2',
          timeLabel: 'Sat 04:02 PM · Figma',
          source: 'Figma',
          description: 'Last Figma frame modified (72 hrs silent · 0 Drive edits)',
          tone: 'muted',
        },
      ],
    },
    {
      id: 'deliv-2',
      clientId: 'kestrel-labs',
      clientName: 'Kestrel Labs',
      name: 'Q1 Launch Deck',
      assignee: 'Maya Lin',
      claimedStatus: 'In Progress · Due Fri',
      passiveSignal: '0 Drive edits · 96h silent',
      signalIcon: 'drive',
      flag: 'At Risk',
      actionLabel: 'Inspect & Ping',
      draftDm:
        'Hey Maya — Q1 Launch Deck is due Friday, and Google Drive shows 0 slide edits over the last 96 hours. Need any copy or slide templates unblocked today?',
      dmSent: false,
      timeline: [
        {
          id: 'st-3',
          timeLabel: 'Mon 09:00 AM · Asana',
          source: 'Slack',
          description: 'Marked “In Progress · On Track” for Friday handoff',
          tone: 'bleeding',
        },
        {
          id: 'st-4',
          timeLabel: 'Thu 02:40 PM · Drive',
          source: 'Drive',
          description: 'Last Google Slides revision saved (96 hrs silent)',
          tone: 'muted',
        },
      ],
    },
    {
      id: 'deliv-3',
      clientId: 'brampton-home',
      clientName: 'Brampton Home',
      name: 'UGC Raw Footage Cut',
      assignee: 'Dev Patel (Contractor)',
      claimedStatus: 'Waiting on Client',
      passiveSignal: 'Client silent · 3d lag',
      signalIcon: 'mail',
      flag: 'Client Stalled',
      actionLabel: 'Draft Nudge',
      draftDm:
        'Hi Claire — gentle bump on the raw footage music license clearance so Dev can lock the final cut before the holiday window closes.',
      dmSent: false,
      timeline: [
        {
          id: 'st-5',
          timeLabel: 'Dec 25 · Gmail',
          source: 'Gmail',
          description: 'Client replied waiting on legal sign-off for raw footage',
          tone: 'watch',
        },
      ],
    },
    {
      id: 'deliv-4',
      clientId: 'solis-roasters',
      clientName: 'Solis Roasters',
      name: 'Checkout CRO Test B',
      assignee: 'Priya Sharma',
      claimedStatus: 'QA Ready',
      passiveSignal: '14 commits · 3h ago',
      signalIcon: 'code',
      flag: 'Verified',
      actionLabel: 'View',
      draftDm: 'Looks solid, Priya — artifact activity confirms QA Ready status.',
      dmSent: false,
      timeline: [
        {
          id: 'st-6',
          timeLabel: 'Today 06:45 AM · GitHub',
          source: 'GitHub',
          description: '14 commits pushed to solis-checkout-cro-b branch',
          tone: 'healthy',
        },
      ],
    },
    {
      id: 'deliv-5',
      clientId: 'verve-health',
      clientName: 'Verve Health',
      name: 'Webflow Pricing Page',
      assignee: 'Liam Brooks',
      claimedStatus: 'Published',
      passiveSignal: 'Drive + Figma synced · 5h ago',
      signalIcon: 'sync',
      flag: 'Verified',
      actionLabel: 'View',
      draftDm: 'All artifacts synced — published pricing table verified.',
      dmSent: false,
      timeline: [
        {
          id: 'st-7',
          timeLabel: 'Today 04:00 AM · Figma + Drive',
          source: 'Figma',
          description: 'Design tokens & final copy deck synced to production build',
          tone: 'healthy',
        },
      ],
    },
  ],
  prospects: [
    {
      id: 'p-1',
      company: 'Roastwell Coffee',
      domain: 'roastwellcoffee.com',
      pod: 'cro',
      buyingSignal: 'Hiring Lifecycle Marketer',
      signalSource: 'LinkedIn Jobs',
      estValue: 9000,
      estHours: 58,
      estMarginPct: 64.6,
      contactName: 'Hannah Park',
      contactTitle: 'VP Ecommerce',
      contactEmail: 'hannah@roastwellcoffee.com',
      emailSubject: 'Before you hire a lifecycle marketer — Solis Roasters benchmark',
      emailBody: `Hi Hannah,

Saw Roastwell is hiring a lifecycle marketer to own retention and checkout conversion.

Before locking in a full-time salary, we run a flat $9k/mo CRO & Klaviyo pod for specialty coffee brands (like Solis Roasters, $155/hr verified delivery efficiency) that ships 2 storefront tests and 4 email flows/month with zero ramp time.

We have 42 hrs/wk opening January 18 — open to a 12-minute teardown of your mobile checkout?

Best,
Aarav Mehta
Northstar Creative`,
      queued: false,
    },
    {
      id: 'p-2',
      company: 'Lumen Botanicals',
      domain: 'lumenbotanicals.co',
      pod: 'cro',
      buyingSignal: 'Klaviyo pop-up audit',
      signalSource: 'Store Telemetry',
      estValue: 9000,
      estHours: 58,
      estMarginPct: 64.6,
      contactName: 'Sonia Patel',
      contactTitle: 'Co-founder',
      contactEmail: 'sonia@lumenbotanicals.co',
      emailSubject: 'Quick win on your Klaviyo welcome pop-up',
      emailBody: `Hi Sonia,

Noticed Lumen's mobile welcome pop-up triggers immediately before shoppers see your hero product carousel — typically costs 1.4–2% in email capture conversion.

We specialize in Shopify Plus CRO & Klaviyo retention ($9k/mo) and have capacity opening Jan 18. Happy to send over a 2-minute Loom teardown if helpful.

Best,
Aarav Mehta
Northstar Creative`,
      queued: false,
    },
    {
      id: 'p-3',
      company: 'Kindred Goods',
      domain: 'kindredgoods.com',
      pod: 'cro',
      buyingSignal: 'Shopify Plus checkout drop-off',
      signalSource: 'Founder Post',
      estValue: 9000,
      estHours: 58,
      estMarginPct: 64.6,
      contactName: 'Tyler Gomez',
      contactTitle: 'Director of Growth',
      contactEmail: 'tyler@kindredgoods.com',
      emailSubject: 'Re: Kindred Shopify Plus checkout friction',
      emailBody: `Hi Tyler,

Came across your post on mobile cart abandonment after migrating to Shopify Plus. Our CRO pod ships 2 live checkout experiments a month and keeps things strictly scoped at $9k/mo.

We open 42 hrs/wk on Jan 18 — want me to send our 3-point checkout audit template?

Best,
Aarav Mehta
Northstar Creative`,
      queued: false,
    },
    {
      id: 'p-4',
      company: 'Nordic Pantry',
      domain: 'nordicpantry.co',
      pod: 'cro',
      buyingSignal: 'Migrated to Shopify Plus',
      signalSource: 'BuiltWith Alert',
      estValue: 9000,
      estHours: 58,
      estMarginPct: 64.6,
      contactName: 'Freya Lindqvist',
      contactTitle: 'Head of Digital',
      contactEmail: 'freya@nordicpantry.co',
      emailSubject: 'Post-migration checkout conversion benchmarks',
      emailBody: `Hi Freya,

Congrats on the Shopify Plus migration. Most DTC food brands see a 6–9% dip in mobile checkout completion during the first 60 days post-launch.

Our E-com CRO & Email pod ($9k/mo) has 1 slot opening Jan 18 to stabilize checkout and lift repeat order rate. Open to a quick teardown?

Best,
Aarav Mehta
Northstar Creative`,
      queued: false,
    },
    {
      id: 'p-5',
      company: 'Helix AI — B2B Launch Retainer',
      domain: 'helixai.dev',
      pod: 'launch',
      buyingSignal: 'Series A announcement',
      signalSource: 'TechCrunch',
      estValue: 10500,
      estHours: 200,
      estMarginPct: -4.8,
      contactName: 'Jordan Lee',
      contactTitle: 'CEO',
      contactEmail: 'jordan@helixai.dev',
      emailSubject: 'Paused by Capacity-Margin Gate',
      emailBody:
        'Outbound paused while B2B SaaS Launch pod sits below margin floor ($53/hr < $120 floor & 104% utilization).',
      queued: false,
      lockedReason:
        'Blocked: $53/hr effective rate < $120 floor & Launch pod at 104% utilization',
    },
  ],
};
