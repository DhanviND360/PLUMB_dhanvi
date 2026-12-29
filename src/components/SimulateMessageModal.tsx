import React, { useEffect, useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { usePlumb } from '../store/PlumbContext';
import { Channel } from '../types/plumb';

const SAMPLE_PROMPTS = [
  {
    label: 'German page + 2 promo videos',
    clientId: 'kestrel-labs',
    channel: 'WhatsApp' as Channel,
    text: 'Hey quick tweak—can we also spin up a German landing page and 2 promo videos before Friday?',
  },
  {
    label: 'Salesforce webhook',
    clientId: 'kestrel-labs',
    channel: 'Slack' as Channel,
    text: 'RevOps asked if you can build a custom Salesforce webhook integration for the demo waitlist form.',
  },
  {
    label: 'Extra holiday UGC pack',
    clientId: 'brampton-home',
    channel: 'WhatsApp' as Channel,
    text: 'Need 4 extra rush UGC reel variants with the new winter hooks by Friday morning.',
  },
  {
    label: 'In-scope copy tweak',
    clientId: 'verve-health',
    channel: 'Gmail' as Channel,
    text: 'Small update on the Webflow pricing comparison table: swap annual discount copy to 20%.',
  },
];

export const SimulateMessageModal: React.FC = () => {
  const {
    state,
    simulateModalOpen,
    simulateDefaultChannel,
    closeSimulateModal,
    simulateIncomingMessage,
    isBusy,
  } = usePlumb();
  const [clientId, setClientId] = useState(state.clients[0].id);
  const [channel, setChannel] = useState<Channel>(simulateDefaultChannel);
  const [messageText, setMessageText] = useState(SAMPLE_PROMPTS[0].text);

  useEffect(() => {
    if (simulateModalOpen) {
      setChannel(simulateDefaultChannel);
    }
  }, [simulateModalOpen, simulateDefaultChannel]);

  if (!simulateModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await simulateIncomingMessage({
      clientId,
      channel,
      messageText: messageText.trim() || SAMPLE_PROMPTS[0].text,
    });
  };

  const applySample = (sample: (typeof SAMPLE_PROMPTS)[number]) => {
    setClientId(sample.clientId);
    setChannel(sample.channel);
    setMessageText(sample.text);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A0A0B]/35 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="simulate-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isBusy.analyze) closeSimulateModal();
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-[24px] w-full max-w-lg p-6 sm:p-7 flex flex-col gap-5 shadow-[0_24px_60px_rgba(0,0,0,0.16)] border border-black/[0.06]"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="simulate-modal-title"
              className="font-jakarta text-[20px] font-semibold tracking-[-0.025em] text-[#0A0A0B]"
            >
              Simulate Client Message
            </h2>
            <p className="text-[13px] text-[#52525B] mt-1 leading-snug">
              Test an incoming ask live against signed SOW clauses and draft a change order.
            </p>
          </div>
          <button
            type="button"
            disabled={isBusy.analyze}
            onClick={closeSimulateModal}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-[#F2F2F5] flex items-center justify-center text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#E5E5EA] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick samples */}
        <div className="flex flex-col gap-2">
          <span className="text-[12px] font-medium text-[#52525B]">Preset scenarios</span>
          <div className="flex flex-wrap gap-1.5">
            {SAMPLE_PROMPTS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => applySample(sample)}
                className="px-3 py-1.5 rounded-full bg-[#F2F2F5] text-[12px] font-medium text-[#0A0A0B] hover:bg-[#E5E5EA] transition-colors"
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-[#52525B]">Client</span>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              className="rounded-[14px] bg-[#F2F2F5] px-3.5 py-2.5 text-[14px] text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15"
            >
              {state.clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.sowDocument})
                </option>
              ))}
            </select>
          </label>

          <div className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-[#52525B]">Channel</span>
            <div className="grid grid-cols-3 gap-1 bg-[#F2F2F5] p-1 rounded-full">
              {(['WhatsApp', 'Gmail', 'Slack'] as Channel[]).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannel(ch)}
                  className={`py-1.5 rounded-full text-[13px] font-medium transition-all ${
                    channel === ch
                      ? 'bg-white text-[#0A0A0B] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                      : 'text-[#52525B] hover:text-[#0A0A0B]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12px] font-medium text-[#52525B]">
              Incoming message
            </span>
            <textarea
              rows={4}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Paste or type a client request to check against signed SOW clauses..."
              className="rounded-[14px] bg-[#F2F2F5] p-3.5 text-[14px] text-[#0A0A0B] focus:outline-none focus:ring-2 focus:ring-black/15 leading-relaxed resize-none"
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            disabled={isBusy.analyze}
            onClick={closeSimulateModal}
            className="px-4 py-2.5 rounded-full text-[13px] font-medium text-[#52525B] hover:text-[#0A0A0B] hover:bg-[#F2F2F5] transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isBusy.analyze}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0A0A0B] text-white text-[13.5px] font-medium hover:bg-[#27272A] disabled:opacity-60 transition-colors"
          >
            {isBusy.analyze && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{isBusy.analyze ? 'Checking SOW...' : 'Analyze Against SOW'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
