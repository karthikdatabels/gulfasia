import { ArrowUpRight } from 'lucide-react';
import { INDUSTRY_SECTORS, type IndustrySector } from '../data/brochureData';

interface IndustriesSectionProps {
  onSelectSector: (category: IndustrySector['filterCategory']) => void;
}

export function IndustriesSection({ onSelectSector }: IndustriesSectionProps) {
  return (
    <section className="border-y border-[#D6E0EE] bg-[#F4F7FC] py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.1em] text-[#B07600] uppercase">
              Industries Served
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A3D7A] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Industrial sectors relying on our mineral supply
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm text-[#425872]">
            Tailored chemical and particle-size grades supporting global oilfield, ceramic, glass, steel, and infrastructure operations.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[#C6D5E8] border-t border-[#C6D5E8] md:grid-cols-3 md:divide-x md:divide-y-0">
          {INDUSTRY_SECTORS.map((sector) => (
            <div
              key={sector.id}
              className="flex flex-col justify-between py-8 md:px-8 first:md:pl-0 last:md:pr-0"
            >
              <div>
                <div className="font-mono text-xs font-bold text-[#D4930A] tabular-nums">
                  {sector.index}
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#0E2440]">
                  {sector.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#425872]">
                  {sector.description}
                </p>
                <p className="mt-5 text-xs font-semibold text-[#0A3D7A]">
                  {sector.keyProducts}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onSelectSector(sector.filterCategory)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A3D7A] transition-colors duration-150 hover:text-[#B07600] cursor-pointer"
                >
                  <span>Explore {sector.filterCategory}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
