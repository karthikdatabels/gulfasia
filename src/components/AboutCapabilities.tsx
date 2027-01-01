import { useState } from 'react';
import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import pulverizingPlantImg from '../assets/images/industrial_pulverizing_plant_1798681960344.jpg';
import { COMPANY_INFO, CORE_CAPABILITIES } from '../data/brochureData';

export function AboutCapabilities() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Executive Mandate & Facility Visual */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.1em] text-[#B07600] uppercase">
              Corporate Overview
            </p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0A3D7A] sm:text-4xl"
              style={{ textWrap: 'balance', lineHeight: 1.12 }}
            >
              Built for precision across the entire mineral supply chain
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#425872] lg:text-base">
              {COMPANY_INFO.aboutParagraph}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#D6E0EE] pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5B728E] uppercase">
                  Legal Entity
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A3D7A]">
                  {COMPANY_INFO.displayName}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5B728E] uppercase">
                  Headquarters
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0A3D7A]">
                  Kelambakkam, Tamil Nadu, India
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <figure className="overflow-hidden rounded-sm border border-[#D6E0EE] bg-[#F4F7FC]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={pulverizingPlantImg}
                    alt="Modern industrial mineral grinding mills and pulverizing unit operations"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#EBF2FB] p-8 text-center text-[#0A3D7A]">
                    <Layers className="mb-3 h-10 w-10 text-[#0F5BB5]" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold">
                      Industrial Processing &amp; Pulverizing Units
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D6E0EE] bg-[#F4F7FC] px-5 py-3 text-xs text-[#2C4563]">
                <span>Processing Infrastructure · Crushing, Milling &amp; Grade Classification</span>
                <span className="font-mono font-semibold text-[#0A3D7A]">API Spec 13A Ready</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Core Capabilities Editorial Ledger */}
        <div id="capabilities" className="mt-20 border-t border-[#D6E0EE] pt-16 lg:mt-24">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.1em] text-[#B07600] uppercase">
                Core Capabilities
              </p>
              <h2
                className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A3D7A] sm:text-3xl"
                style={{ textWrap: 'balance' }}
              >
                Integrated sourcing, processing &amp; maritime execution
              </h2>
            </div>
            <p className="max-w-[50ch] text-sm leading-relaxed text-[#425872]">
              Single-point accountability from mine procurement through mill processing, export bagging, and global vessel chartering.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#D6E0EE] border-y border-[#D6E0EE]">
            {CORE_CAPABILITIES.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 gap-3 py-7 transition-colors duration-150 hover:bg-[#F4F7FC] md:grid-cols-12 md:items-baseline md:gap-8 md:px-4"
              >
                <div className="md:col-span-1 font-mono text-sm font-bold text-[#D4930A] tabular-nums">
                  {item.index}.
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-lg font-semibold text-[#0E2440] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#0F5BB5]">
                    {item.scope}
                  </p>
                </div>
                <p className="md:col-span-7 text-sm leading-relaxed text-[#425872] sm:text-[15px]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
