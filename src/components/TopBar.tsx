import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Compass,
  Home,
  Menu,
  Plus,
  RotateCcw,
  Smartphone,
  Users,
} from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';

interface TopBarProps {
  title: string;
  subtitle?: string;
  onOpenMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  title,
  onOpenMobileMenu,
}) => {
  const {
    route,
    metrics,
    openSimulateModal,
    aiStatus,
    state,
    setRoute,
    reopenOnboarding,
    resetDemoData,
  } = usePlumb();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, [menuOpen]);

  const contextPill =
    route === 'scope-firewall'
      ? `${metrics.pendingScopeCount} pending · $${metrics.totalUnbilledCreepFlagged.toLocaleString()} flagged`
      : route === 'delivery-audit'
      ? `${metrics.unresolvedAuditCount} flagged`
      : route === 'founder-brief'
      ? `${metrics.baselineNetMarginPct.toFixed(1)}% net margin`
      : null;

  return (
    <header className="bg-[#F5F5F7]/90 backdrop-blur-md border-b border-black/[0.06] px-4 lg:px-6 shrink-0 sticky top-0 z-20">
      <div className="h-16 flex items-center justify-between gap-4">
        {/* Left: Title + Quiet Count Pill (never truncated) */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-full text-[#52525B] hover:text-[#0A0A0B] hover:bg-black/[0.05] shrink-0"
          >
            <Menu className="w-4 h-4" />
          </button>

          <h1 className="font-jakarta text-[22px] font-semibold tracking-[-0.025em] text-[#0A0A0B] whitespace-nowrap shrink-0">
            {title}
          </h1>

          {contextPill && (
            <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-black/[0.06] font-mono text-[11.5px] font-medium text-[#52525B] tabular-nums whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              {contextPill}
            </span>
          )}
        </div>

        {/* Right: Max 3 calm controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* 1. Compact Status Dot Pill */}
          <button
            type="button"
            onClick={() => setRoute('overlay-rules')}
            title={
              aiStatus.mode === 'live'
                ? `Connected to live Gemini (${aiStatus.model})`
                : 'Running deterministic local fallback engine (no API key required)'
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/[0.06] text-[12px] font-medium text-[#52525B] hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                aiStatus.mode === 'live' ? 'bg-[#15803D]' : 'bg-[#D97706]'
              }`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">
              {aiStatus.mode === 'live' ? 'Live Gemini' : 'Local AI'}
            </span>
          </button>

          {/* 2. Demo Tools Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ECECF0] text-[#0A0A0B] text-[13px] font-medium hover:bg-[#E2E2E8] transition-colors whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Demo Tools</span>
              <span className="sm:hidden">Tools</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#52525B] transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 rounded-[18px] bg-white border border-black/[0.08] shadow-[0_12px_32px_rgba(0,0,0,0.1)] p-2 flex flex-col gap-0.5 z-50"
              >
                <div className="px-3 py-2.5 border-b border-black/[0.06] mb-1">
                  <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#0A0A0B]">
                    <Users className="w-3.5 h-3.5 text-[#8E8E93]" aria-hidden="true" />
                    <span className="truncate">
                      {state.onboarding.agencyName || 'Northstar Creative'}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#52525B] mt-0.5 tabular-nums">
                    {state.team.length} people · $0 contractor seats
                  </p>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    reopenOnboarding();
                  }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-[13px] font-medium text-[#0A0A0B] hover:bg-[#F5F5F7] transition-colors text-left"
                >
                  <Compass className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  <span>Restart Guided Setup</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setRoute('mobile-wa');
                  }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-[13px] font-medium text-[#0A0A0B] hover:bg-[#F5F5F7] transition-colors text-left"
                >
                  <Smartphone className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  <span>Mobile WA View</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    setRoute('landing');
                  }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-[13px] font-medium text-[#0A0A0B] hover:bg-[#F5F5F7] transition-colors text-left"
                >
                  <Home className="w-4 h-4 text-[#52525B]" aria-hidden="true" />
                  <span>Landing Page</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMenuOpen(false);
                    resetDemoData();
                  }}
                  className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl text-[13px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors text-left mt-1 border-t border-black/[0.06] pt-2.5"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Reset Demo</span>
                </button>
              </div>
            )}
          </div>

          {/* 3. One Primary Black Pill Button */}
          <button
            type="button"
            onClick={() => openSimulateModal('WhatsApp')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0A0A0B] text-white text-[13px] font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Simulate Message</span>
            <span className="sm:hidden">Simulate</span>
          </button>
        </div>
      </div>
    </header>
  );
};
