import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/brochureData';

const QUICK_TOPICS = [
  {
    label: 'General Export Inquiry',
    message:
      'Hello Gulfasia Trade Engineering, I would like to discuss mineral supply and export availability.',
  },
  {
    label: 'API 13A Barite Quote (4.20 / 4.10 SG)',
    message:
      'Hello Gulfasia Trade Engineering, please share pricing and latest TDS for API Spec 13A Barite (4.20 / 4.10 SG).',
  },
  {
    label: 'Industrial Minerals Inquiry',
    message:
      'Hello Gulfasia Trade Engineering, I would like to inquire about your industrial minerals portfolio and grades.',
  },
  {
    label: 'Container / Break-Bulk Freight',
    message:
      "Hello Gulfasia Trade Engineering, please share 20' HD FCL (27 MT) / break-bulk shipment schedules and packing details.",
  },
];

export function buildWhatsAppUrl(message?: string): string {
  const base = COMPANY_INFO.whatsappHref;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppFloat() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 no-print sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-[min(310px,calc(100vw-2rem))] overflow-hidden rounded-sm border border-[#D6E0EE] bg-white shadow-xl"
            role="dialog"
            aria-label="WhatsApp Trade Desk Quick Inquiry"
          >
            <div className="flex items-start justify-between border-b-[2px] border-[#D4930A] bg-[#0A3D7A] px-4 py-3.5 text-white">
              <div>
                <div className="font-display text-sm font-bold">
                  Trade Desk Contact
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#DCEBFF] tabular-nums">
                  {COMPANY_INFO.phone}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close contact menu"
                className="inline-flex h-7 w-7 items-center justify-center rounded-sm text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-3.5">
              <p className="mb-2.5 text-xs text-[#425872]">
                Select a topic to open WhatsApp with a pre-filled inquiry:
              </p>

              <div className="space-y-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <a
                    key={topic.label}
                    href={buildWhatsAppUrl(topic.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-sm border border-[#D6E0EE] bg-[#F4F7FC] px-3 py-2.5 text-xs font-semibold text-[#0E2440] transition-colors hover:border-[#25D366] hover:bg-[#ECFDF3] hover:text-[#126B35]"
                  >
                    <span>{topic.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#5B728E]" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#0A3D7A] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#062B5A]"
                >
                  <Phone className="h-4 w-4 text-[#F5C443]" aria-hidden="true" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm bg-[#1E8E4B] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#17723B]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stacked vertically: Call button directly above WhatsApp button */}
      <div className="flex flex-col items-end gap-2.5">
        <a
          href={COMPANY_INFO.phoneHref}
          aria-label={`Call ${COMPANY_INFO.phone}`}
          className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-[#F5C443]/50 bg-[#0A3D7A] text-sm font-bold text-white shadow-lg transition-transform duration-150 hover:scale-[1.04] hover:bg-[#062B5A] sm:w-auto sm:min-w-[132px] sm:justify-center sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B429]"
        >
          <Phone className="h-5 w-5 shrink-0 text-[#F5C443]" aria-hidden="true" />
          <span className="hidden sm:inline">Call</span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? 'Close WhatsApp quick inquiry' : 'Open WhatsApp quick inquiry'}
          className="inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#1E8E4B] text-sm font-bold text-white shadow-lg transition-transform duration-150 hover:scale-[1.04] hover:bg-[#17723B] sm:w-auto sm:min-w-[132px] sm:justify-center sm:px-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A3D7A]"
        >
          {open ? (
            <X className="h-5 w-5 shrink-0" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
