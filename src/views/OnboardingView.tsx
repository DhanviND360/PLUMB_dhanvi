import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  FolderOpen,
  Hash,
  Loader2,
  Mail,
  MessageCircle,
  Shield,
} from 'lucide-react';
import { PlumbLogo } from '../components/PlumbLogo';
import { usePlumb } from '../store/PlumbContext';
import { OnboardingState } from '../types/plumb';

const TEAM_SIZES: OnboardingState['teamSize'][] = ['1–5', '6–15', '16–25'];

const PAIN_OPTIONS: {
  id: OnboardingState['primaryPain'];
  title: string;
  desc: string;
  tag?: string;
}[] = [
  {
    id: 'scope_creep',
    title: 'Unpaid extra work (“quick favors”)',
    desc: 'Clients sneak extra pages, revisions, or videos into WhatsApp and email.',
    tag: 'Main Feature · Scope Firewall',
  },
  {
    id: 'delivery_slip',
    title: 'Projects silently slipping',
    desc: 'Tasks say “In Review” while design or dev files haven’t moved in days.',
  },
  {
    id: 'margin_blind',
    title: 'Not sure which clients make money',
    desc: 'You run retainers without timers and only notice thin margins at month-end.',
  },
];

const CONNECTOR_META: Record<string, { label: string; desc: string; icon: React.ReactNode }> = {
  'int-wa': {
    label: 'WhatsApp Business',
    desc: 'Read client requests & send one-tap approvals',
    icon: <MessageCircle className="w-4 h-4 text-[#15803D]" aria-hidden="true" />,
  },
  'int-gmail': {
    label: 'Gmail',
    desc: 'Watch client email threads for out-of-scope asks',
    icon: <Mail className="w-4 h-4 text-[#0A0A0B]" aria-hidden="true" />,
  },
  'int-slack': {
    label: 'Slack',
    desc: 'Flag internal stalls & scope requests in client channels',
    icon: <Hash className="w-4 h-4 text-[#0A0A0B]" aria-hidden="true" />,
  },
  'int-drive': {
    label: 'Google Drive (SOW PDFs)',
    desc: 'Read signed contracts to verify what is included',
    icon: <FolderOpen className="w-4 h-4 text-[#0A0A0B]" aria-hidden="true" />,
  },
};

export const OnboardingView: React.FC = () => {
  const {
    state,
    setRoute,
    toggleIntegrationConnection,
    parseAndAddClientSow,
    completeOnboarding,
    isBusy,
  } = usePlumb();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [agencyName, setAgencyName] = useState(
    state.onboarding.agencyName || 'Northstar Creative'
  );
  const [teamSize, setTeamSize] = useState<OnboardingState['teamSize']>(
    state.onboarding.teamSize || '6–15'
  );
  const [primaryPain, setPrimaryPain] = useState<OnboardingState['primaryPain']>(
    state.onboarding.primaryPain || 'scope_creep'
  );
  const [sowMode, setSowMode] = useState<'sample' | 'paste'>('sample');
  const [customSowName, setCustomSowName] = useState('Client_Retainer_SOW_2026.pdf');
  const [customSowText, setCustomSowText] = useState('');

  const primaryIntegrations = state.integrations.filter((i) =>
    ['int-wa', 'int-gmail', 'int-slack', 'int-drive'].includes(i.id)
  );

  const handleFinish = async () => {
    let firstSowLabel = 'Kestrel_Launch_SOW_2026.pdf';
    if (sowMode === 'paste' && customSowText.trim().length > 15) {
      firstSowLabel = customSowName.trim() || 'Uploaded_SOW.pdf';
      await parseAndAddClientSow('kestrel-labs', firstSowLabel, customSowText.trim());
    }

    const targetRoute =
      primaryPain === 'delivery_slip'
        ? 'delivery-audit'
        : primaryPain === 'margin_blind'
        ? 'profit-guru'
        : 'scope-firewall';

    completeOnboarding({
      agencyName: agencyName.trim() || 'Northstar Creative',
      teamSize,
      primaryPain,
      firstSowLabel,
      targetRoute,
    });
  };

  const handleSkip = () => {
    completeOnboarding({
      agencyName: agencyName.trim() || 'Northstar Creative',
      teamSize,
      primaryPain: 'scope_creep',
      firstSowLabel: 'Kestrel_Launch_SOW_2026.pdf',
      targetRoute: 'scope-firewall',
    });
  };

  const progressPct = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#0A0A0B] flex flex-col">
      {/* Minimal Top Bar */}
      <header className="h-16 px-4 sm:px-8 flex items-center justify-between gap-4 border-b border-black/[0.06] bg-[#F5F5F7]/90 backdrop-blur-md shrink-0">
        <button
          type="button"
          onClick={() => setRoute('landing')}
          className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity shrink-0"
        >
          <PlumbLogo color="#0A0A0B" size={16} />
          <span className="font-jakarta font-semibold text-[16px] tracking-[-0.02em]">
            Plumb
          </span>
        </button>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-[11.5px] font-medium text-[#52525B] tabular-nums">
            Step {step} of 3
          </span>
          <div className="w-20 sm:w-28 h-1.5 rounded-full bg-black/[0.08] overflow-hidden">
            <div
              className="h-full bg-[#0A0A0B] origin-left transition-transform duration-300"
              style={{ transform: `scaleX(${progressPct / 100})` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="text-[13px] font-medium text-[#52525B] hover:text-[#0A0A0B] transition-colors whitespace-nowrap shrink-0"
        >
          Skip to demo
        </button>
      </header>

      {/* Centered Calm Onboarding Card */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-[580px] rounded-[28px] bg-white border border-black/[0.06] shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-6 sm:p-9 flex flex-col gap-7 lp-fade-in">
          {step === 1 && (
            <>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  1 · Quick Setup (Under 60 Seconds)
                </span>
                <h1 className="font-jakarta text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0A0A0B]">
                  Let&apos;s protect your agency&apos;s margin.
                </h1>
                <p className="text-[15px] leading-[1.55] text-[#52525B]">
                  Tell us a little about your team so we can start you in the right view.
                </p>
              </div>

              <div className="flex flex-col gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-medium text-[#0A0A0B]">
                    Agency name
                  </span>
                  <input
                    type="text"
                    value={agencyName}
                    onChange={(e) => setAgencyName(e.target.value)}
                    placeholder="e.g. Northstar Creative"
                    className="w-full rounded-[14px] bg-[#F2F2F5] px-4 py-3 text-[15px] text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15"
                  />
                </label>

                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-[#0A0A0B]">
                    Team size (including contractors)
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {TEAM_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setTeamSize(sz)}
                        className={`py-2.5 px-3 rounded-full text-[13px] font-medium transition-all border ${
                          teamSize === sz
                            ? 'bg-[#0A0A0B] text-white border-[#0A0A0B]'
                            : 'bg-[#F2F2F5] text-[#52525B] border-transparent hover:text-[#0A0A0B]'
                        }`}
                      >
                        {sz} people
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-[#0A0A0B]">
                    What costs you the most right now?
                  </span>
                  <div className="flex flex-col gap-2">
                    {PAIN_OPTIONS.map((opt) => {
                      const active = primaryPain === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPrimaryPain(opt.id)}
                          className={`w-full text-left p-4 rounded-[16px] border transition-all flex items-start justify-between gap-3 ${
                            active
                              ? 'bg-[#09090B] text-white border-[#09090B]'
                              : 'bg-[#F2F2F5] text-[#0A0A0B] border-transparent hover:bg-[#EAEAEF]'
                          }`}
                        >
                          <div className="flex flex-col gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[14px] font-semibold">
                                {opt.title}
                              </span>
                              {opt.tag && (
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10.5px] font-medium ${
                                    active
                                      ? 'bg-[#22C55E]/20 text-[#22C55E]'
                                      : 'bg-white text-[#15803D]'
                                  }`}
                                >
                                  {opt.tag}
                                </span>
                              )}
                            </div>
                            <span
                              className={`text-[13px] leading-snug ${
                                active ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                              }`}
                            >
                              {opt.desc}
                            </span>
                          </div>
                          <span
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                              active
                                ? 'bg-[#22C55E] border-[#22C55E] text-[#09090B]'
                                : 'border-black/20 bg-white'
                            }`}
                          >
                            {active && <Check className="w-3 h-3" aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  2 · Read-Only Connections
                </span>
                <h1 className="font-jakarta text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0A0A0B]">
                  Connect the tools you already open.
                </h1>
                <p className="text-[15px] leading-[1.55] text-[#52525B]">
                  No migration and no new app for your team. Plumb only reads — it{' '}
                  <strong className="text-[#0A0A0B] font-semibold">
                    never sends a message
                  </strong>{' '}
                  without your approval.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                {primaryIntegrations.map((int) => {
                  const meta = CONNECTOR_META[int.id];
                  if (!meta) return null;
                  return (
                    <button
                      key={int.id}
                      type="button"
                      onClick={() => toggleIntegrationConnection(int.id)}
                      className="w-full text-left p-4 rounded-[16px] bg-[#F2F2F5] hover:bg-[#EAEAEF] transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                          {meta.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-[14px] font-semibold text-[#0A0A0B] truncate">
                            {meta.label}
                          </p>
                          <p className="text-[12.5px] text-[#52525B] truncate">
                            {meta.desc}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-[12px] font-medium shrink-0 transition-colors ${
                          int.connected
                            ? 'bg-[#F0FDF4] text-[#15803D]'
                            : 'bg-white text-[#52525B]'
                        }`}
                      >
                        {int.connected ? 'Connected' : 'Paused'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[14px] bg-[#F5F5F7] px-4 py-3 flex items-center gap-2.5 text-[12.5px] text-[#52525B]">
                <Shield className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                <span>Draft-only mode is hard-locked. You can revoke any channel in one click.</span>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div className="flex flex-col gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                  3 · Your First Signed Contract
                </span>
                <h1 className="font-jakarta text-[28px] sm:text-[32px] font-semibold tracking-[-0.03em] leading-[1.1] text-[#0A0A0B]">
                  Give Plumb a contract to guard.
                </h1>
                <p className="text-[15px] leading-[1.55] text-[#52525B]">
                  This is how the <strong className="text-[#0A0A0B] font-semibold">Scope Firewall</strong> knows what&apos;s included vs. what should be quoted extra.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setSowMode('sample')}
                  className={`w-full text-left p-4 rounded-[16px] border transition-all flex items-start justify-between gap-3 ${
                    sowMode === 'sample'
                      ? 'bg-[#09090B] text-white border-[#09090B]'
                      : 'bg-[#F2F2F5] text-[#0A0A0B] border-transparent hover:bg-[#EAEAEF]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <FileText
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        sowMode === 'sample' ? 'text-[#22C55E]' : 'text-[#52525B]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-[14px] font-semibold">
                        Use sample contract (Recommended)
                      </span>
                      <span
                        className={`text-[12.5px] leading-snug ${
                          sowMode === 'sample' ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                        }`}
                      >
                        Kestrel_Launch_SOW_2026.pdf · Preloaded with 4 real unpaid client asks to try right away.
                      </span>
                    </div>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      sowMode === 'sample'
                        ? 'bg-[#22C55E] border-[#22C55E] text-[#09090B]'
                        : 'border-black/20 bg-white'
                    }`}
                  >
                    {sowMode === 'sample' && <Check className="w-3 h-3" aria-hidden="true" />}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSowMode('paste')}
                  className={`w-full text-left p-4 rounded-[16px] border transition-all flex items-start justify-between gap-3 ${
                    sowMode === 'paste'
                      ? 'bg-[#09090B] text-white border-[#09090B]'
                      : 'bg-[#F2F2F5] text-[#0A0A0B] border-transparent hover:bg-[#EAEAEF]'
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-[14px] font-semibold">
                      Paste your own contract text
                    </span>
                    <span
                      className={`text-[12.5px] leading-snug ${
                        sowMode === 'paste' ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                      }`}
                    >
                      Plumb parses your deliverables and hourly extra-work rate automatically.
                    </span>
                  </div>
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      sowMode === 'paste'
                        ? 'bg-[#22C55E] border-[#22C55E] text-[#09090B]'
                        : 'border-black/20 bg-white'
                    }`}
                  >
                    {sowMode === 'paste' && <Check className="w-3 h-3" aria-hidden="true" />}
                  </span>
                </button>

                {sowMode === 'paste' && (
                  <div className="flex flex-col gap-2.5 pt-1">
                    <input
                      type="text"
                      value={customSowName}
                      onChange={(e) => setCustomSowName(e.target.value)}
                      placeholder="Contract filename (e.g. Acme_SOW.pdf)"
                      className="w-full rounded-[12px] bg-[#F2F2F5] px-3.5 py-2.5 text-[13.5px] text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15"
                    />
                    <textarea
                      rows={4}
                      value={customSowText}
                      onChange={(e) => setCustomSowText(e.target.value)}
                      placeholder="Paste key clauses, e.g. Includes 1 landing page and 2 revision rounds. Extra pages, videos, or translations billed at $130/hr..."
                      className="w-full rounded-[12px] bg-[#F2F2F5] p-3.5 text-[13.5px] leading-relaxed text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15 resize-none"
                    />
                  </div>
                )}
              </div>
            </>
          )}

          {/* Card Footer Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-black/[0.06]">
            {step === 1 ? (
              <button
                type="button"
                onClick={() => setRoute('landing')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13.5px] font-medium text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F2F2F5] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-[13.5px] font-medium text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F2F2F5] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s === 1 ? 2 : 3))}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0B] text-white text-[14px] font-medium hover:bg-[#27272A] transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                disabled={isBusy.sow}
                onClick={handleFinish}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0A0A0B] text-white text-[14px] font-medium hover:bg-[#27272A] disabled:opacity-60 transition-colors"
              >
                {isBusy.sow ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : null}
                <span>
                  {isBusy.sow
                    ? 'Parsing contract...'
                    : primaryPain === 'delivery_slip'
                    ? 'Open Delivery Audit'
                    : primaryPain === 'margin_blind'
                    ? 'Open Profit Summary'
                    : 'Open Scope Firewall'}
                </span>
                {!isBusy.sow && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};
