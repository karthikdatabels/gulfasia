import { useState } from 'react';
import { COMPANY_INFO } from '../data/brochureData';

export function Footer() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <footer className="border-t-[4px] border-[#D4930A] bg-[#062B5A] text-[#DCEBFF] no-print">
      <div className="mx-auto max-w-[1360px] px-6 py-16 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Corporate Identity with GATE Logo */}
          <div className="md:col-span-4">
            {!logoFailed ? (
              <div className="inline-block max-w-full rounded-sm bg-white p-2">
                <img
                  src={COMPANY_INFO.logoPath}
                  alt="GATE Gulf Asia Trading & Engineering logo"
                  onError={() => setLogoFailed(true)}
                  className="h-auto w-[230px] max-w-full object-contain sm:w-[260px]"
                />
              </div>
            ) : (
              <div className="font-display text-base font-bold tracking-tight text-white">
                {COMPANY_INFO.legalName}
              </div>
            )}
            <p className="mt-4 max-w-[40ch] text-xs leading-relaxed text-[#C8DDF2]">
              {COMPANY_INFO.registrationNote}. Supplying API Spec 13A Barite Ore, Barite Powder, industrial minerals, pulverizing services, and global maritime chartering.
            </p>
          </div>

          {/* Product Lines */}
          <div className="md:col-span-3">
            <div className="text-xs font-bold tracking-wider text-[#F5C443] uppercase">
              Product Divisions
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-[#C8DDF2]">
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  API 13A Barite Ore &amp; Powder
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Bentonite &amp; Vermiculite
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Quartz, Feldspar &amp; China Clay
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Limestone, Dolomite &amp; Bauxite
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-white transition-colors">
                  Calcite &amp; Export Cement
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <div className="text-xs font-bold tracking-wider text-[#F5C443] uppercase">
              Corporate
            </div>
            <ul className="mt-4 space-y-2.5 text-xs text-[#C8DDF2]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  Company Overview
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-white transition-colors">
                  Capabilities
                </a>
              </li>
              <li>
                <a href="#specifications" className="hover:text-white transition-colors">
                  Technical Data Sheets
                </a>
              </li>
              <li>
                <a href="#logistics" className="hover:text-white transition-colors">
                  Packing &amp; Shipments
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.brochurePath}
                  download="Gulfasia_Trade_Engineering_Brochure.pdf"
                  className="hover:text-white transition-colors"
                >
                  Brochure PDF
                </a>
              </li>
            </ul>
          </div>

          {/* Trade Office */}
          <div className="md:col-span-3">
            <div className="text-xs font-bold tracking-wider text-[#F5C443] uppercase">
              Trade Office
            </div>
            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#C8DDF2]">
              <div>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="font-mono text-sm font-semibold text-white hover:text-[#F5C443] tabular-nums"
                >
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div>
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#6EE7A0] hover:text-white transition-colors"
                >
                  Chat on WhatsApp →
                </a>
              </div>
              <div>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="font-mono text-xs font-medium text-white hover:text-[#F5C443]"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div>
                <a
                  href={COMPANY_INFO.supportEmailHref}
                  className="font-mono text-xs text-[#DCEBFF] hover:text-[#F5C443]"
                >
                  {COMPANY_INFO.supportEmail}
                </a>
              </div>
              <div>
                <a
                  href={COMPANY_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-[#DCEBFF] hover:text-[#F5C443]"
                >
                  {COMPANY_INFO.website}
                </a>
              </div>
              <address className="pt-1 not-italic">
                {COMPANY_INFO.fullAddress}
              </address>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#B6CEE6] sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </div>
          <div>Kelambakkam, Tamil Nadu, India</div>
        </div>
      </div>
    </footer>
  );
}
