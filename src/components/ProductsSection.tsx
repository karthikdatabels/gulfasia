import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Layers, MessageCircle, X } from 'lucide-react';
import bariteOreImg from '../assets/images/barite_ore_macro_1798681961217.jpg';
import baritePowderImg from '../assets/images/barite_powder_lab_1798681960689.jpg';
import {
  BARITE_HIGHLIGHTS,
  OTHER_MINERALS,
  type MineralProduct,
} from '../data/brochureData';
import { buildWhatsAppUrl } from './WhatsAppFloat';

export type CategoryFilter =
  | 'All Minerals'
  | 'Drilling & Oilfield'
  | 'Ceramics & Glass'
  | 'Construction & Metallurgy';

interface ProductsSectionProps {
  activeCategory: CategoryFilter;
  onCategoryChange: (cat: CategoryFilter) => void;
  onSelectMineralForQuote: (mineralName: string) => void;
}

type BariteFormTab = 'ore' | 'powder';

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All Minerals',
  'Drilling & Oilfield',
  'Ceramics & Glass',
  'Construction & Metallurgy',
];

export function ProductsSection({
  activeCategory,
  onCategoryChange,
  onSelectMineralForQuote,
}: ProductsSectionProps) {
  const [bariteTab, setBariteTab] = useState<BariteFormTab>('ore');
  const [bariteImgError, setBariteImgError] = useState(false);
  const [selectedMineral, setSelectedMineral] = useState<MineralProduct | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMineral(null);
    };
    if (selectedMineral) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMineral]);

  const filteredMinerals =
    activeCategory === 'All Minerals'
      ? OTHER_MINERALS
      : OTHER_MINERALS.filter((item) => item.category === activeCategory);

  const activeBariteImage = bariteTab === 'ore' ? bariteOreImg : baritePowderImg;

  return (
    <section id="products" className="bg-white py-20 lg:py-28">
      {/* Flagship Barite Division — Airy Ice-Blue Band with Gold & Royal Blue Accents */}
      <div className="border-y border-[#D6E0EE] bg-[#EBF2FB] text-[#0E2440]">
        <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-6">
              <p className="flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#425872] uppercase">
                <span className="text-[#B07600]">Flagship Commodity</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#0A3D7A]">API Spec 13A</span>
                <span aria-hidden="true">·</span>
                <span>Barium Sulfate (BaSO₄)</span>
              </p>

              <h2
                className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0A3D7A] sm:text-4xl lg:text-[2.65rem]"
                style={{ textWrap: 'balance', lineHeight: 1.1 }}
              >
                Indian Barite Ore &amp; Pulverized Powder
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#2C4563] sm:text-[15px]">
                {BARITE_HIGHLIGHTS.etymology} {BARITE_HIGHLIGHTS.globalPosition}
              </p>

              {/* Product form switcher */}
              <div
                role="tablist"
                aria-label="Barite Product Form"
                className="mt-8 flex border-b border-[#C6D5E8]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={bariteTab === 'ore'}
                  onClick={() => {
                    setBariteTab('ore');
                    setBariteImgError(false);
                  }}
                  className={`relative pb-3.5 pr-6 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    bariteTab === 'ore'
                      ? 'text-[#0A3D7A]'
                      : 'text-[#5B728E] hover:text-[#0A3D7A]'
                  }`}
                >
                  Barite Ore (Lumps)
                  {bariteTab === 'ore' && (
                    <motion.span
                      layoutId="barite-tab-indicator"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D4930A]"
                    />
                  )}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={bariteTab === 'powder'}
                  onClick={() => {
                    setBariteTab('powder');
                    setBariteImgError(false);
                  }}
                  className={`relative px-6 pb-3.5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    bariteTab === 'powder'
                      ? 'text-[#0A3D7A]'
                      : 'text-[#5B728E] hover:text-[#0A3D7A]'
                  }`}
                >
                  Barite Powder (API 13A)
                  {bariteTab === 'powder' && (
                    <motion.span
                      layoutId="barite-tab-indicator"
                      className="absolute inset-x-0 bottom-0 h-[3px] bg-[#D4930A]"
                    />
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={bariteTab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="pt-6"
                >
                  <h3 className="font-display text-lg font-semibold text-[#0E2440]">
                    {bariteTab === 'ore'
                      ? 'Grey Barite Ore — Onshore & Offshore Drilling Supply'
                      : 'Barite Powder — 4.20 & 4.10 SG Minimum Guaranteed'}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#425872]">
                    {bariteTab === 'ore'
                      ? BARITE_HIGHLIGHTS.oreDescription
                      : BARITE_HIGHLIGHTS.powderDescription}
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-6 border-t border-[#C6D5E8] pt-5">
                    <div>
                      <div className="text-xs font-medium text-[#5B728E]">
                        Guaranteed Grades
                      </div>
                      <div className="mt-1 font-mono text-base font-bold text-[#0A3D7A] tabular-nums">
                        4.20 / 4.10 SG Min.
                      </div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-[#5B728E]">
                        {bariteTab === 'ore' ? 'Max Lump Size' : 'Typical 75μm Residue'}
                      </div>
                      <div className="mt-1 font-mono text-base font-bold text-[#0A3D7A] tabular-nums">
                        {bariteTab === 'ore' ? '200 mm Max' : '2.1% Wt (3% Max)'}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectMineralForQuote(
                          bariteTab === 'ore' ? 'Barite Ore' : 'Barite Powder'
                        )
                      }
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#F0B429] px-6 py-2.5 text-sm font-bold text-[#062B5A] transition-colors hover:bg-[#DDA015] cursor-pointer"
                    >
                      <span>
                        Inquire for {bariteTab === 'ore' ? 'Barite Ore' : 'Barite Powder'}
                      </span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <a
                      href="#specifications"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A3D7A] hover:text-[#B07600] underline underline-offset-4"
                    >
                      <span>View API 13A Data Sheet</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-[#C6D5E8] bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  {!bariteImgError ? (
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={bariteTab}
                        src={activeBariteImage}
                        alt={
                          bariteTab === 'ore'
                            ? 'Raw high-density grey Barite Ore crystalline lumps'
                            : 'Finely milled API Spec 13A Barite Powder with laboratory test sieves'
                        }
                        initial={{ opacity: 0.25, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.3 }}
                        referrerPolicy="no-referrer"
                        onError={() => setBariteImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    </AnimatePresence>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F7FC] p-8 text-center">
                      <Layers className="mb-2 h-9 w-9 text-[#0A3D7A]" aria-hidden="true" />
                      <p className="text-sm font-medium text-[#0A3D7A]">
                        {bariteTab === 'ore' ? 'Grey Barite Ore' : 'API 13A Barite Powder'}
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D6E0EE] bg-white px-5 py-3 font-mono text-xs font-semibold text-[#0A3D7A] tabular-nums">
                  <span>
                    {bariteTab === 'ore'
                      ? 'BaSO₄: 90% / 85% MIN · MOISTURE: 2% MAX'
                      : 'DENSITY: 4.22 / 4.12 SG TYP. · <6μm: 22.8% / 24.59%'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industrial Minerals & Cement Catalog */}
      <div className="mx-auto max-w-[1360px] px-6 pt-20 lg:px-10 lg:pt-24">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D6E0EE] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.1em] text-[#B07600] uppercase">
              Product Portfolio
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A3D7A]"
              style={{ textWrap: 'balance' }}
            >
              Industrial minerals &amp; cement grades
            </h2>
            <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[#425872] sm:text-[15px]">
              Beyond API Spec 13A Barite, we source, process, pack, and export 10 core industrial mineral and cement lines tailored to buyer chemical and sizing requirements.
            </p>
          </div>

          <div className="text-xs text-[#5B728E]">
            <span className="font-mono text-sm font-bold text-[#0A3D7A] tabular-nums">
              {filteredMinerals.length}
            </span>{' '}
            of {OTHER_MINERALS.length} product lines shown
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {CATEGORY_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`min-h-[40px] rounded-sm px-4 py-2 text-xs font-semibold tracking-wide transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0A3D7A] text-white'
                  : 'border border-[#D6E0EE] bg-[#F4F7FC] text-[#2C4563] hover:border-[#0A3D7A] hover:text-[#0A3D7A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Architectural Product Directory Grid */}
        <div className="mt-8 grid grid-cols-1 border-t border-l border-[#D6E0EE] sm:grid-cols-2 lg:grid-cols-5">
          {filteredMinerals.map((mineral: MineralProduct) => (
            <article
              key={mineral.id}
              onClick={() => setSelectedMineral(mineral)}
              className="group flex flex-col justify-between border-r border-b border-[#D6E0EE] bg-white p-6 transition-colors duration-150 hover:bg-[#F4F7FC] cursor-pointer"
            >
              <div>
                <p className="text-[11px] font-semibold text-[#0F5BB5]">
                  {mineral.category}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold text-[#0E2440] group-hover:text-[#0A3D7A] transition-colors">
                  {mineral.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#5B728E]">
                  {mineral.formulaOrType}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#425872]">
                  {mineral.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between pt-3 border-t border-[#E6EEF6]">
                <span className="text-[11px] font-semibold text-[#0A3D7A] group-hover:text-[#B07600] transition-colors">
                  Specifications
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-[#5B728E] group-hover:text-[#D4930A] transition-colors"
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Mineral Detail Modal */}
      <AnimatePresence>
        {selectedMineral && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#062B5A]/55 p-4 backdrop-blur-xs"
            onClick={() => setSelectedMineral(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mineral-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-sm border border-[#D6E0EE] bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between border-b-[3px] border-[#D4930A] bg-[#0A3D7A] px-6 py-5 text-white">
                <div>
                  <p className="text-xs text-[#DCEBFF]">
                    {selectedMineral.category} ·{' '}
                    <span className="font-mono text-[#F5C443] font-semibold">
                      {selectedMineral.formulaOrType}
                    </span>
                  </p>
                  <h3
                    id="mineral-modal-title"
                    className="mt-1 font-display text-2xl font-bold"
                  >
                    {selectedMineral.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMineral(null)}
                  aria-label="Close mineral details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/30 text-white hover:bg-white/15 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-[#2C4563]">
                  {selectedMineral.summary}
                </p>

                <dl className="divide-y divide-[#E6EEF6] border-y border-[#D6E0EE] text-sm">
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-xs font-semibold text-[#5B728E]">Applications</dt>
                    <dd className="col-span-2 text-[#0E2440]">
                      {selectedMineral.applications}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-xs font-semibold text-[#5B728E]">Supply Form</dt>
                    <dd className="col-span-2 text-[#0E2440]">
                      {selectedMineral.supplyForm}
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-xs font-semibold text-[#5B728E]">Export Packing</dt>
                    <dd className="col-span-2 text-[#0E2440]">
                      New 1.50 MT Big Bags (FIBC) or custom buyer specifications
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-xs font-semibold text-[#5B728E]">Shipping Modes</dt>
                    <dd className="col-span-2 text-[#0E2440]">
                      20&apos; HD FCL (27 MT) or break-bulk vessel charters
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedMineral(null)}
                    className="min-h-[42px] rounded-sm border border-[#CBD7E6] bg-white px-4 py-2 text-xs font-semibold text-[#2C4563] hover:bg-[#F4F7FC] cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Gulfasia Trade Engineering, I would like to inquire about ${selectedMineral.name} (${selectedMineral.formulaOrType}). Please share specifications and FOB/CIF pricing.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm bg-[#1E8E4B] px-4 py-2 text-xs font-bold text-white hover:bg-[#17723B]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const target = selectedMineral.name;
                      setSelectedMineral(null);
                      onSelectMineralForQuote(target);
                    }}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#F0B429] px-5 py-2 text-xs font-bold text-[#062B5A] hover:bg-[#DDA015] cursor-pointer"
                  >
                    <span>Request Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
