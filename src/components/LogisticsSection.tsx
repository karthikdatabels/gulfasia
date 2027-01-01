import { useState } from 'react';
import { Anchor, ArrowRight, Package, Ship } from 'lucide-react';
import logisticsImg from '../assets/images/maritime_bulk_logistics_1798681962549.jpg';
import { OPERATIONS_WORKFLOW, PACKING_AND_SHIPPING } from '../data/brochureData';

interface LogisticsSectionProps {
  onApplyLoadToQuote: (params: {
    product: string;
    grade: string;
    quantityMt: string;
    shippingMode: string;
  }) => void;
}

const PRESET_TONNAGES = [27, 135, 540, 2700];

export function LogisticsSection({ onApplyLoadToQuote }: LogisticsSectionProps) {
  const [tonnageInput, setTonnageInput] = useState<string>('270');
  const [selectedForm, setSelectedForm] = useState<'Barite Powder' | 'Barite Ore'>(
    'Barite Powder'
  );
  const [selectedGrade, setSelectedGrade] = useState<'4.20 SG Min.' | '4.10 SG Min.'>(
    '4.20 SG Min.'
  );
  const [imgFailed, setImgFailed] = useState(false);

  const parsedTonnage = Math.max(0, Number(tonnageInput) || 0);
  const bigBagsNeeded = parsedTonnage > 0 ? Math.ceil(parsedTonnage / 1.5) : 0;
  const fclContainers = parsedTonnage > 0 ? Math.ceil(parsedTonnage / 27) : 0;
  const recommendedMode =
    parsedTonnage >= 1000
      ? "Break-Bulk Vessel Charter (or Multi-Lot 20' HD FCL)"
      : "20' HD FCL Container Load (27 MT / 18 Bags per FCL)";

  return (
    <section id="logistics" className="border-t border-[#D6E0EE] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.1em] text-[#B07600] uppercase">
              Packing &amp; Maritime Logistics
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A3D7A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Export bagging, container stuffing &amp; vessel chartering
            </h2>
          </div>
          <p className="max-w-[50ch] text-sm leading-relaxed text-[#425872]">
            Coordinating domestic transport, new 1.50 MT FIBC jumbo bagging, 20&apos; Heavy Duty container loads, and break-bulk ocean charters worldwide.
          </p>
        </div>

        {/* Full-Width Logistics Operations Photograph */}
        {!imgFailed && (
          <figure className="mt-10 overflow-hidden rounded-sm border border-[#D6E0EE] bg-[#F4F7FC]">
            <div className="aspect-[21/9] w-full overflow-hidden">
              <img
                src={logisticsImg}
                alt="1.50 MT FIBC bulk jumbo bags staged inside an export logistics warehouse ready for container loading"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D6E0EE] bg-[#F4F7FC] px-6 py-3 text-xs text-[#2C4563]">
              <span>Export Dispatch · 1.50 MT New FIBC Big Bags · 20&apos; HD FCL &amp; Break-Bulk Loading</span>
              <span className="font-mono font-bold text-[#0A3D7A] tabular-nums">
                18 Bags = 27 MT / FCL
              </span>
            </figcaption>
          </figure>
        )}

        {/* 4-Stage Corporate Execution Workflow */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#D6E0EE] border-y border-[#D6E0EE] md:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {OPERATIONS_WORKFLOW.map((stage, idx) => (
            <div
              key={stage.step}
              className={`py-7 lg:px-6 first:lg:pl-0 last:lg:pr-0 ${
                idx === 1 ? 'md:pl-6' : idx === 2 ? 'lg:border-t-0' : ''
              }`}
            >
              <div className="font-mono text-xs font-bold text-[#D4930A] tabular-nums">
                Stage {stage.step}
              </div>
              <h3 className="mt-2 font-display text-base font-semibold text-[#0E2440]">
                {stage.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#425872]">
                {stage.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Packing Summary + Interactive Load Estimator */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border-t border-[#D6E0EE] pt-6">
              <div className="flex items-center gap-2.5 text-[#0A3D7A]">
                <Package className="h-4 w-4 text-[#D4930A]" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#0E2440]">
                  Standard Export Packing
                </h3>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#425872]">
                {PACKING_AND_SHIPPING.packing.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#D6E0EE] pt-6">
              <div className="flex items-center gap-2.5 text-[#0A3D7A]">
                <Ship className="h-4 w-4 text-[#D4930A]" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#0E2440]">
                  Shipment &amp; Vessel Modes
                </h3>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-[#425872]">
                {PACKING_AND_SHIPPING.shipments.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#D6E0EE] bg-[#EBF2FB] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C6D5E8] pb-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#0A3D7A]">
                    Container &amp; Big Bag Load Estimator
                  </h3>
                  <p className="mt-0.5 text-xs text-[#425872]">
                    Calculated from 1.50 MT Big Bags and 27 MT per 20&apos; HD FCL (18 bags/container)
                  </p>
                </div>
                <Anchor className="h-5 w-5 text-[#0A3D7A]" aria-hidden="true" />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="calc-form"
                    className="block text-xs font-semibold text-[#2C4563]"
                  >
                    Material Form
                  </label>
                  <select
                    id="calc-form"
                    value={selectedForm}
                    onChange={(e) =>
                      setSelectedForm(e.target.value as 'Barite Powder' | 'Barite Ore')
                    }
                    className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] bg-white px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                  >
                    <option value="Barite Powder">Barite Powder (API 13A)</option>
                    <option value="Barite Ore">Barite Ore (Lumps)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="calc-grade"
                    className="block text-xs font-semibold text-[#2C4563]"
                  >
                    Specific Gravity Grade
                  </label>
                  <select
                    id="calc-grade"
                    value={selectedGrade}
                    onChange={(e) =>
                      setSelectedGrade(
                        e.target.value as '4.20 SG Min.' | '4.10 SG Min.'
                      )
                    }
                    className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] bg-white px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                  >
                    <option value="4.20 SG Min.">4.20 SG Min. (90% BaSO₄ Min.)</option>
                    <option value="4.10 SG Min.">4.10 SG Min. (85% BaSO₄ Min.)</option>
                  </select>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="calc-tonnage"
                    className="block text-xs font-semibold text-[#2C4563]"
                  >
                    Required Order Volume (Metric Tons)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_TONNAGES.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setTonnageInput(String(preset))}
                        className={`rounded-sm px-2.5 py-1 font-mono text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                          Number(tonnageInput) === preset
                            ? 'bg-[#0A3D7A] text-white'
                            : 'border border-[#CBD7E6] bg-white text-[#2C4563] hover:border-[#0A3D7A]'
                        }`}
                      >
                        {preset.toLocaleString()} MT
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  id="calc-tonnage"
                  type="number"
                  min={1}
                  max={100000}
                  step={1}
                  value={tonnageInput}
                  onChange={(e) => setTonnageInput(e.target.value)}
                  className="mt-2 w-full min-h-[44px] rounded-sm border border-[#CBD7E6] bg-white px-3.5 py-2 font-mono text-base font-semibold text-[#0E2440] tabular-nums focus:border-[#0A3D7A] focus:outline-none"
                  placeholder="Enter tonnage in MT"
                />
              </div>

              {/* Calculated Output Strip */}
              <div className="mt-6 grid grid-cols-1 divide-y divide-[#D6E0EE] border border-[#D6E0EE] bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="p-4">
                  <div className="text-xs text-[#5B728E]">1.50 MT Big Bags</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#0E2440] tabular-nums">
                    {bigBagsNeeded.toLocaleString()}
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs text-[#5B728E]">20&apos; HD FCL Loads</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#0A3D7A] tabular-nums">
                    {fclContainers.toLocaleString()}
                  </div>
                </div>

                <div className="p-4">
                  <div className="text-xs text-[#5B728E]">Total Net Weight</div>
                  <div className="mt-1 font-mono text-2xl font-bold text-[#B07600] tabular-nums">
                    {parsedTonnage.toLocaleString()} MT
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[#C6D5E8] pt-5 sm:flex-row sm:items-center">
                <div className="text-xs leading-relaxed text-[#2C4563]">
                  <span className="font-semibold text-[#0E2440]">Recommended Dispatch:</span>{' '}
                  {recommendedMode}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onApplyLoadToQuote({
                      product: selectedForm,
                      grade: selectedGrade,
                      quantityMt: String(parsedTonnage || 27),
                      shippingMode:
                        parsedTonnage >= 1000
                          ? 'Break-bulk vessel'
                          : "20' HD FCL (27 MT/container)",
                    })
                  }
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#F0B429] px-5 py-2 text-xs font-bold text-[#062B5A] transition-colors hover:bg-[#DDA015] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Apply Load to Quote</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
