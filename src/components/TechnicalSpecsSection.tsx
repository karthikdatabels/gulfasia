import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import labInspectionImg from '../assets/images/mineral_quality_inspection_1798681961151.jpg';
import {
  ORE_POWDER_SPECS,
  POWDER_SUPPLY_RESULTS,
} from '../data/brochureData';

type SpecTab = 'ore-powder' | 'powder-results';
type GradeFilter = 'all' | '4.20' | '4.10';

export function TechnicalSpecsSection() {
  const [activeTab, setActiveTab] = useState<SpecTab>('ore-powder');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [labImgFailed, setLabImgFailed] = useState(false);

  const handleDownloadCsv = () => {
    let csvContent = '';
    let filename = '';

    if (activeTab === 'ore-powder') {
      const headers = ['No.', 'Property', 'Unit'];
      if (gradeFilter !== '4.10') headers.push('4.20 SG Min. Requirement');
      if (gradeFilter !== '4.20') headers.push('4.10 SG Min. Requirement');

      const rows = ORE_POWDER_SPECS.map((row) => {
        const cols = [String(row.no), `"${row.property}"`, `"${row.unit}"`];
        if (gradeFilter !== '4.10') cols.push(`"${row.sg420}"`);
        if (gradeFilter !== '4.20') cols.push(`"${row.sg410}"`);
        return cols.join(',');
      });

      csvContent = [headers.join(','), ...rows].join('\n');
      filename = 'gulfasia-barite-ore-powder-spec.csv';
    } else {
      const headers = ['No.', 'Property', 'Unit'];
      if (gradeFilter !== '4.10') {
        headers.push('4.20 SG Min. Requirement', '4.20 SG Min. Typical Result');
      }
      if (gradeFilter !== '4.20') {
        headers.push('4.10 SG Min. Requirement', '4.10 SG Min. Typical Result');
      }

      const rows = POWDER_SUPPLY_RESULTS.map((row) => {
        const cols = [String(row.no), `"${row.property}"`, `"${row.unit}"`];
        if (gradeFilter !== '4.10') cols.push(`"${row.sg420Req}"`, `"${row.sg420Result}"`);
        if (gradeFilter !== '4.20') cols.push(`"${row.sg410Req}"`, `"${row.sg410Result}"`);
        return cols.join(',');
      });

      csvContent = [headers.join(','), ...rows].join('\n');
      filename = 'gulfasia-barite-powder-typical-results.csv';
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="specifications"
      className="border-t border-[#D6E0EE] bg-[#F4F7FC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Top QA narrative paired with testing laboratory visual */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-[0.1em] text-[#B07600] uppercase">
              Quality Assurance &amp; Laboratory Testing
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A3D7A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              API Spec 13A Technical Data Sheets
            </h2>
            <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-[#425872] sm:text-[15px]">
              Guaranteed chemical purity, density, heavy metal limits, and particle size controls for both 4.20 SG Min. and 4.10 SG Min. grades. Export the current view directly to CSV or print a clean specification sheet.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3 no-print">
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#CBD7E6] bg-white px-4 py-2 text-xs font-semibold text-[#0A3D7A] transition-colors hover:border-[#0A3D7A] hover:bg-[#EBF2FB] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#CBD7E6] bg-white px-4 py-2 text-xs font-semibold text-[#0A3D7A] transition-colors hover:border-[#0A3D7A] hover:bg-[#EBF2FB] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Print Datasheet</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 no-print">
            {!labImgFailed && (
              <figure className="overflow-hidden rounded-sm border border-[#D6E0EE] bg-white">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={labInspectionImg}
                    alt="Mineral analytical testing laboratory measuring density and ore composition"
                    referrerPolicy="no-referrer"
                    onError={() => setLabImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="border-t border-[#D6E0EE] bg-white px-4 py-2.5 text-xs font-medium text-[#425872]">
                  Pre-shipment density, moisture &amp; particle size verification
                </figcaption>
              </figure>
            )}
          </div>
        </div>

        {/* Controls Bar */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-b border-[#C6D5E8] pb-4 lg:flex-row lg:items-center no-print">
          <div
            role="tablist"
            aria-label="Specification Sheet Selector"
            className="flex flex-wrap gap-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'ore-powder'}
              onClick={() => setActiveTab('ore-powder')}
              className={`rounded-sm px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'ore-powder'
                  ? 'bg-[#0A3D7A] text-white'
                  : 'border border-[#D6E0EE] bg-white text-[#2C4563] hover:text-[#0A3D7A]'
              }`}
            >
              Barite Ore / Powder Spec (11 Parameters)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'powder-results'}
              onClick={() => setActiveTab('powder-results')}
              className={`rounded-sm px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'powder-results'
                  ? 'bg-[#0A3D7A] text-white'
                  : 'border border-[#D6E0EE] bg-white text-[#2C4563] hover:text-[#0A3D7A]'
              }`}
            >
              Powder Typical Supply Results
            </button>
          </div>

          <div
            role="group"
            aria-label="Filter by Specific Gravity Grade"
            className="inline-flex items-center gap-1 rounded-sm border border-[#D6E0EE] bg-white p-1"
          >
            {(
              [
                { id: 'all', label: 'Both Grades' },
                { id: '4.20', label: '4.20 SG Min.' },
                { id: '4.10', label: '4.10 SG Min.' },
              ] as const
            ).map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setGradeFilter(g.id)}
                className={`rounded-sm px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  gradeFilter === g.id
                    ? 'bg-[#F0B429] text-[#062B5A]'
                    : 'text-[#425872] hover:text-[#0A3D7A]'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {/* Data Table */}
        <div className="mt-6 overflow-hidden rounded-sm border border-[#D6E0EE] bg-white shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E0EE] bg-[#EBF2FB] px-5 py-3.5">
            <h3 className="font-display text-sm font-semibold text-[#0E2440]">
              {activeTab === 'ore-powder'
                ? 'Technical Data Sheet — Barite Ore / Powder'
                : 'Product Data Sheet — Barite Powder (Typical Results of Supply)'}
            </h3>
            <span className="font-mono text-xs font-semibold text-[#0A3D7A] tabular-nums">
              API SPEC 13A ·{' '}
              {gradeFilter === 'all' ? '4.20 & 4.10 SG' : `${gradeFilter} SG MIN.`}
            </span>
          </div>

          <div className="overflow-x-auto">
            {activeTab === 'ore-powder' ? (
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-[2px] border-[#D4930A] bg-[#0A3D7A] text-white">
                    <th className="w-16 px-5 py-3.5 font-mono text-xs font-semibold">
                      No.
                    </th>
                    <th className="px-5 py-3.5 text-xs font-semibold">Property</th>
                    <th className="px-5 py-3.5 text-xs font-semibold">Unit</th>
                    {gradeFilter !== '4.10' && (
                      <th className="px-5 py-3.5 text-right font-mono text-xs font-semibold">
                        4.20 SG Min. Requirement
                      </th>
                    )}
                    {gradeFilter !== '4.20' && (
                      <th className="px-5 py-3.5 text-right font-mono text-xs font-semibold">
                        4.10 SG Min. Requirement
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EEF6]">
                  {ORE_POWDER_SPECS.map((row, idx) => (
                    <tr
                      key={row.no}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFE]'}
                    >
                      <td className="px-5 py-3.5 font-mono text-xs text-[#5B728E] tabular-nums">
                        {String(row.no).padStart(2, '0')}
                      </td>
                      <td className="px-5 py-3.5 font-medium text-[#0E2440]">
                        {row.property}
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[#425872]">
                        {row.unit}
                      </td>
                      {gradeFilter !== '4.10' && (
                        <td className="px-5 py-3.5 text-right font-mono text-sm font-bold text-[#0A3D7A] tabular-nums">
                          {row.sg420}
                        </td>
                      )}
                      {gradeFilter !== '4.20' && (
                        <td className="px-5 py-3.5 text-right font-mono text-sm font-semibold text-[#0F5BB5] tabular-nums">
                          {row.sg410}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/20 bg-[#0A3D7A] text-white">
                    <th rowSpan={2} className="w-16 px-5 py-3.5 font-mono text-xs font-semibold">
                      No.
                    </th>
                    <th rowSpan={2} className="px-5 py-3.5 text-xs font-semibold">
                      Property
                    </th>
                    <th rowSpan={2} className="px-5 py-3.5 text-xs font-semibold">
                      Unit
                    </th>
                    {gradeFilter !== '4.10' && (
                      <th
                        colSpan={2}
                        className="border-l border-white/20 px-5 py-2.5 text-center font-mono text-xs font-semibold"
                      >
                        4.20 SG Min.
                      </th>
                    )}
                    {gradeFilter !== '4.20' && (
                      <th
                        colSpan={2}
                        className="border-l border-white/20 px-5 py-2.5 text-center font-mono text-xs font-semibold"
                      >
                        4.10 SG Min.
                      </th>
                    )}
                  </tr>
                  <tr className="border-b-[2px] border-[#D4930A] bg-[#0F5BB5] text-white">
                    {gradeFilter !== '4.10' && (
                      <>
                        <th className="border-l border-white/20 px-5 py-2 text-right font-mono text-xs font-medium text-[#DCEBFF]">
                          Requirement
                        </th>
                        <th className="px-5 py-2 text-right font-mono text-xs font-bold text-[#FCD96B]">
                          Typical Result
                        </th>
                      </>
                    )}
                    {gradeFilter !== '4.20' && (
                      <>
                        <th className="border-l border-white/20 px-5 py-2 text-right font-mono text-xs font-medium text-[#DCEBFF]">
                          Requirement
                        </th>
                        <th className="px-5 py-2 text-right font-mono text-xs font-bold text-[#FCD96B]">
                          Typical Result
                        </th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6EEF6]">
                  {POWDER_SUPPLY_RESULTS.map((row, idx) => (
                    <tr
                      key={row.no}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFE]'}
                    >
                      <td className="px-5 py-4 font-mono text-xs text-[#5B728E] tabular-nums">
                        {String(row.no).padStart(2, '0')}
                      </td>
                      <td className="px-5 py-4 font-medium text-[#0E2440]">
                        {row.property}
                      </td>
                      <td className="px-5 py-4 font-mono text-xs text-[#425872]">
                        {row.unit}
                      </td>
                      {gradeFilter !== '4.10' && (
                        <>
                          <td className="border-l border-[#E6EEF6] px-5 py-4 text-right font-mono text-sm text-[#425872] tabular-nums">
                            {row.sg420Req}
                          </td>
                          <td className="px-5 py-4 text-right font-mono text-sm font-bold text-[#0A3D7A] tabular-nums">
                            {row.sg420Result}
                          </td>
                        </>
                      )}
                      {gradeFilter !== '4.20' && (
                        <>
                          <td className="border-l border-[#E6EEF6] px-5 py-4 text-right font-mono text-sm text-[#425872] tabular-nums">
                            {row.sg410Req}
                          </td>
                          <td className="px-5 py-4 text-right font-mono text-sm font-bold text-[#0A3D7A] tabular-nums">
                            {row.sg410Result}
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Visual Compliance Margin Strip for Max-Limit Powder Parameters */}
        {activeTab === 'powder-results' && (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 no-print">
            {POWDER_SUPPLY_RESULTS.filter((r) => r.limitType === 'max').map((row) => {
              const displayValue =
                gradeFilter === '4.10' ? row.sg410Value : row.sg420Value;
              const pctOfLimit = Math.min(
                100,
                Math.round((displayValue / row.limitValue) * 100)
              );
              return (
                <div
                  key={row.no}
                  className="rounded-sm border border-[#D6E0EE] bg-white p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs font-medium text-[#2C4563]">
                      {row.property}
                    </p>
                    <span className="font-mono text-xs text-[#5B728E] whitespace-nowrap shrink-0 tabular-nums">
                      Max {row.limitValue}
                    </span>
                  </div>
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="font-mono text-2xl font-bold text-[#0A3D7A] tabular-nums">
                      {gradeFilter === '4.10' ? row.sg410Result : row.sg420Result}
                    </span>
                    <span className="text-xs text-[#425872]">
                      {gradeFilter === '4.10' ? '4.10 SG' : '4.20 SG'} typical ({pctOfLimit}% of limit)
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#DCEBFF]">
                    <div
                      className="h-full bg-gradient-to-r from-[#0A3D7A] to-[#D4930A]"
                      style={{ width: `${pctOfLimit}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
