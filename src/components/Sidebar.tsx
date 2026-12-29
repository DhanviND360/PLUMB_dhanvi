import React from 'react';
import {
  ArrowRight,
  ClipboardCheck,
  FileText,
  FolderKanban,
  LineChart,
  Shield,
  SlidersHorizontal,
  TrendingUp,
  X,
} from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';
import { RouteId } from '../types/plumb';
import { PlumbLogo } from './PlumbLogo';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: RouteId;
  label: string;
  icon: React.FC<{ className?: string; 'aria-hidden'?: boolean }>;
  badge?: number;
  badgeTone?: 'bleeding' | 'watch';
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { route, setRoute, metrics, state } = usePlumb();

  const navItems: NavItem[] = [
    { id: 'founder-brief', label: 'Founder Brief', icon: FileText },
    {
      id: 'scope-firewall',
      label: 'Scope Firewall',
      icon: Shield,
      badge: metrics.pendingScopeCount,
      badgeTone: 'bleeding',
    },
    {
      id: 'delivery-audit',
      label: 'Delivery Audit',
      icon: ClipboardCheck,
      badge: metrics.unresolvedAuditCount,
      badgeTone: 'watch',
    },
    { id: 'profit-guru', label: 'Profit Guru', icon: LineChart },
    { id: 'growth-gate', label: 'Growth Gate', icon: TrendingUp },
    { id: 'clients', label: 'Clients', icon: FolderKanban },
    { id: 'overlay-rules', label: 'Overlay & Rules', icon: SlidersHorizontal },
  ];

  const handleSelect = (id: RouteId) => {
    setRoute(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full min-h-screen bg-[#F5F5F7] border-r border-black/[0.06] w-[228px] shrink-0">
      <div className="px-3.5 py-5 flex flex-col gap-6">
        {/* Brand Wordmark */}
        <div className="flex items-center justify-between px-2.5">
          <button
            type="button"
            onClick={() => handleSelect('founder-brief')}
            className="flex items-center gap-2 text-[#0A0A0B] hover:opacity-80 transition-opacity"
          >
            <PlumbLogo color="#0A0A0B" size={18} />
            <span className="font-jakarta font-semibold text-[18px] tracking-[-0.03em] text-[#0A0A0B]">
              Plumb
            </span>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-full text-[#52525B] hover:text-[#0A0A0B] hover:bg-black/[0.05]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Primary Navigation */}
        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleSelect(item.id)}
                className={`flex items-center justify-between w-full px-3 py-2.5 rounded-xl text-[13.5px] transition-all duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#0A0A0B] font-medium shadow-[0_1px_3px_rgba(0,0,0,0.06)]'
                    : 'text-[#52525B] font-normal hover:text-[#0A0A0B] hover:bg-black/[0.04]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`w-[16px] h-[16px] shrink-0 ${
                      active ? 'text-[#0A0A0B]' : 'text-[#8E8E93]'
                    }`}
                    aria-hidden
                  />
                  <span>{item.label}</span>
                  {item.id === 'scope-firewall' && !item.badge && (
                    <span className="text-[10px] font-medium text-[#15803D]">
                      Main
                    </span>
                  )}
                </span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full font-mono text-[11px] font-medium tabular-nums ${
                      item.badgeTone === 'bleeding'
                        ? 'bg-[#FEF2F2] text-[#B91C1C]'
                        : 'bg-[#FFFBEB] text-[#B45309]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer: Single Workspace Card + Single Link */}
      <div className="px-3.5 pb-5 pt-4 flex flex-col gap-2">
        <div className="bg-white rounded-[16px] p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] border border-black/[0.06] flex flex-col gap-1.5">
          <p className="font-jakarta text-[13.5px] font-semibold tracking-[-0.015em] text-[#0A0A0B] truncate">
            {state.onboarding.agencyName || 'Northstar Creative'}
          </p>
          <p className="text-[12px] text-[#52525B] tabular-nums">
            {state.team.length} people · <span className="font-mono">$299/mo</span> flat
          </p>
          <div className="flex items-center gap-1.5 pt-1 text-[11.5px] text-[#15803D] font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-[#15803D]" aria-hidden="true" />
            <span className="tabular-nums">{metrics.connectedChannelCount} connected</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleSelect('mobile-wa')}
          className="flex items-center justify-between px-3 py-2 rounded-xl text-[#52525B] hover:text-[#0A0A0B] hover:bg-black/[0.04] text-[13px] font-medium transition-colors whitespace-nowrap"
        >
          <span>Mobile WA Preview</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#8E8E93]" aria-hidden />
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block sticky top-0 h-screen shrink-0 z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0A0A0B]/30 backdrop-blur-[2px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full shadow-2xl">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
};
