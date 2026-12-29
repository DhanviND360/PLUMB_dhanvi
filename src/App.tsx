/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { GettingStartedStrip } from './components/GettingStartedStrip';
import { Sidebar } from './components/Sidebar';
import { SimulateMessageModal } from './components/SimulateMessageModal';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import { PlumbProvider, usePlumb } from './store/PlumbContext';
import { RouteId } from './types/plumb';
import { ClientDossierView } from './views/ClientDossierView';
import { DeliveryAuditView } from './views/DeliveryAuditView';
import { FounderBriefView } from './views/FounderBriefView';
import { GrowthGateView } from './views/GrowthGateView';
import { LandingPageView } from './views/LandingPageView';
import { MobileWaPreviewView } from './views/MobileWaPreviewView';
import { OnboardingView } from './views/OnboardingView';
import { OverlayRulesView } from './views/OverlayRulesView';
import { ProfitGuruView } from './views/ProfitGuruView';
import { ScopeFirewallView } from './views/ScopeFirewallView';

const ROUTE_META: Record<
  Exclude<RouteId, 'mobile-wa' | 'landing' | 'onboarding'>,
  { title: string; subtitle: string }
> = {
  'founder-brief': {
    title: 'Founder Brief',
    subtitle: 'Morning commercial & delivery summary',
  },
  'scope-firewall': {
    title: 'Scope Firewall',
    subtitle: 'Real-time client ask verification against signed SOWs',
  },
  'delivery-audit': {
    title: 'Delivery Audit',
    subtitle: 'Passive artifact verification across Figma, Drive, and GitHub',
  },
  'profit-guru': {
    title: 'Profit Guru & Repricing',
    subtitle: 'Fractional-CFO unit economics reconstructed without timesheets',
  },
  'growth-gate': {
    title: 'Growth Gate',
    subtitle: 'Capacity- & margin-gated outbound sales',
  },
  clients: {
    title: 'Clients',
    subtitle: 'Commercial dossier & signed SOW truth',
  },
  'overlay-rules': {
    title: 'Overlay & Rules',
    subtitle: 'Zero-migration tool connections, flat pricing, and trust guardrails',
  },
};

const PlumbShell: React.FC = () => {
  const { route } = usePlumb();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (route === 'landing') {
    return (
      <>
        <LandingPageView />
        <ToastContainer />
      </>
    );
  }

  if (route === 'onboarding') {
    return (
      <>
        <OnboardingView />
        <ToastContainer />
      </>
    );
  }

  if (route === 'mobile-wa') {
    return (
      <>
        <MobileWaPreviewView />
        <ToastContainer />
      </>
    );
  }

  const meta = ROUTE_META[route];
  const isFixedViewportRoute = route === 'scope-firewall';

  return (
    <div
      className={`flex bg-background text-on-background ${
        isFixedViewportRoute ? 'min-h-screen lg:h-screen lg:overflow-hidden' : 'min-h-screen'
      }`}
    >
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div
        className={`flex-1 min-w-0 flex flex-col ${
          isFixedViewportRoute ? 'min-h-screen lg:h-screen lg:min-h-0' : 'min-h-screen'
        }`}
      >
        <TopBar
          title={meta.title}
          subtitle={meta.subtitle}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <GettingStartedStrip />

        {route === 'founder-brief' && <FounderBriefView />}
        {route === 'scope-firewall' && <ScopeFirewallView />}
        {route === 'delivery-audit' && <DeliveryAuditView />}
        {route === 'profit-guru' && <ProfitGuruView />}
        {route === 'growth-gate' && <GrowthGateView />}
        {route === 'clients' && <ClientDossierView />}
        {route === 'overlay-rules' && <OverlayRulesView />}
      </div>

      <SimulateMessageModal />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <PlumbProvider>
      <PlumbShell />
    </PlumbProvider>
  );
}
