import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download } from 'lucide-react';
import heroPortImg from '../assets/images/hero_port_export_1798681961113.jpg';
import { COMPANY_INFO, HERO_METRICS } from '../data/brochureData';

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="bg-white pt-[59px] sm:pt-[67px] lg:pt-[73px] xl:pt-[79px]">
      {/* Royal Sapphire Blue Full-Bleed Hero Banner */}
      <div className="relative flex min-h-[60vh] items-center overflow-hidden bg-[#0A3D7A] sm:min-h-[68vh]">
        <div className="absolute inset-0">
          {!imgFailed ? (
            <img
              src={heroPortImg}
              alt="Ocean-going bulk carrier vessel loading industrial minerals at a deep-water export port terminal"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#062B5A] via-[#0A3D7A] to-[#0F5BB5]" />
          )}

          {/* Crisp royal blue directional gradient matching GATE logo */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#062B5A]/90 via-[#0A3D7A]/66 to-[#0A3D7A]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#062B5A]/38 via-transparent to-transparent"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 py-14 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-[0.1em] text-[#E6EFFA] uppercase">
              <span className="text-[#F5C443]">{COMPANY_INFO.brandTagline}</span>
              <span aria-hidden="true" className="text-[#F5C443]">
                ·
              </span>
              <span>Govt. of India Registered Export Organization</span>
            </p>

            <h1
              className="mt-5 font-display font-bold tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.4rem, 4.6vw, 4.1rem)',
                lineHeight: 1.07,
                textWrap: 'balance',
              }}
            >
              Industrial Minerals &amp; API 13A Barite Supplied Globally
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-[#EEF4FC] sm:text-lg">
              End-to-end sourcing, dedicated pulverizing units, strict laboratory quality verification, and global ship chartering — delivering guaranteed 4.20 and 4.10 SG Barite and industrial minerals from India to destination ports worldwide.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-sm bg-[#F0B429] px-7 py-3 text-sm font-bold tracking-wide text-[#062B5A] transition-colors duration-150 hover:bg-[#DDA015] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B429]"
              >
                <span>Request Trade Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={COMPANY_INFO.brochurePath}
                download="Gulfasia_Trade_Engineering_Brochure.pdf"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-sm border border-white/60 bg-white/12 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white hover:text-[#0A3D7A] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Brochure PDF</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Crisp Ice-Blue Metrics Ledger with Subtle Gold Rule */}
      <div className="border-t-[3px] border-[#D4930A] border-b border-b-[#D6E0EE] bg-[#EBF2FB]">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="grid grid-cols-1 divide-y divide-[#C6D5E8] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-6 sm:px-6 lg:px-8 first:sm:pl-0 lg:first:pl-0 lg:last:pr-0 ${
                  idx >= 2 ? 'sm:border-t sm:border-[#C6D5E8] lg:border-t-0' : ''
                }`}
              >
                <div className="font-mono text-xl font-bold tracking-tight text-[#0A3D7A] tabular-nums lg:text-2xl">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium leading-relaxed text-[#425872]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
