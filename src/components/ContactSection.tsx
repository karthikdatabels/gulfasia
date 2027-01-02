import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Download, Globe, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, OTHER_MINERALS } from '../data/brochureData';
import { buildWhatsAppUrl } from './WhatsAppFloat';

export interface QuotePrefill {
  product: string;
  grade: string;
  quantityMt: string;
  shippingMode: string;
  nonce: number;
}

interface ContactSectionProps {
  prefill: QuotePrefill | null;
}

const PRODUCT_OPTIONS = [
  'Barite Powder',
  'Barite Ore',
  ...OTHER_MINERALS.map((m) => m.name),
];

export function ContactSection({ prefill }: ContactSectionProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState('Barite Powder');
  const [grade, setGrade] = useState('4.20 SG Min.');
  const [quantityMt, setQuantityMt] = useState('270');
  const [shippingMode, setShippingMode] = useState("20' HD FCL (27 MT/container)");
  const [destinationNotes, setDestinationNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.product) setProduct(prefill.product);
    if (prefill.grade) setGrade(prefill.grade);
    if (prefill.quantityMt) setQuantityMt(prefill.quantityMt);
    if (prefill.shippingMode) setShippingMode(prefill.shippingMode);
    setSubmittedRef(null);
  }, [prefill]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!companyName.trim() || !contactName.trim()) {
      setErrorMsg('Please enter your company name and primary contact person.');
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setErrorMsg('Please provide a valid business email address.');
      return;
    }

    if (trimmedPhone.length < 7) {
      setErrorMsg('Please provide a valid telephone or WhatsApp number.');
      return;
    }

    const referenceCode = `GTE-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(referenceCode);
  };

  return (
    <section
      id="contact"
      className="border-t border-[#D6E0EE] bg-[#F4F7FC] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="overflow-hidden rounded-sm border border-[#D6E0EE] bg-white shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Royal Sapphire Blue Directory Panel */}
            <div className="bg-[#0A3D7A] p-8 text-white lg:col-span-5 lg:p-12">
              <p className="text-xs font-bold tracking-[0.1em] text-[#F5C443] uppercase">
                Global Trade &amp; Export Desk
              </p>
              <h2
                className="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                style={{ textWrap: 'balance', lineHeight: 1.15 }}
              >
                Request FOB/CIF pricing, specifications, or vessel schedules
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#DCEBFF]">
                Share your target specific gravity, packing preference, and destination port. Our export operations desk responds with grade availability and freight options.
              </p>

              <div className="mt-10 space-y-6 border-t border-white/20 pt-8">
                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C443]" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#C8DDF2]">Direct Export Line / WhatsApp</div>
                    <div className="mt-0.5 font-mono text-lg font-semibold text-white tabular-nums">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="hover:text-[#F5C443]"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </div>
                    <div className="mt-2.5 flex flex-col items-start gap-2">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="inline-flex min-w-[172px] items-center justify-center gap-1.5 rounded-sm bg-[#F0B429] px-3.5 py-2 text-xs font-bold text-[#062B5A] transition-colors hover:bg-[#DDA015]"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Call Now</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          'Hello Gulfasia Trade Engineering, I would like to inquire about mineral exports.'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-w-[172px] items-center justify-center gap-1.5 rounded-sm bg-[#1E8E4B] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#17723B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C443]" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#C8DDF2]">Corporate Email</div>
                    <div className="mt-0.5 flex flex-col gap-1">
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="inline-block font-mono text-sm font-medium text-white hover:text-[#F5C443]"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <a
                        href={COMPANY_INFO.supportEmailHref}
                        className="inline-block font-mono text-sm font-normal text-[#DCEBFF] hover:text-[#F5C443]"
                      >
                        {COMPANY_INFO.supportEmail}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C443]" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#C8DDF2]">Official Website</div>
                    <a
                      href={COMPANY_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-mono text-sm font-medium text-white hover:text-[#F5C443]"
                    >
                      {COMPANY_INFO.website}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C443]" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#C8DDF2]">Registered Office</div>
                    <div className="mt-0.5 text-sm font-semibold text-white">
                      {COMPANY_INFO.legalName}
                    </div>
                    <address className="mt-1 not-italic text-sm leading-relaxed text-[#DCEBFF]">
                      {COMPANY_INFO.addressLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </address>
                  </div>
                </div>

                <div className="pt-3">
                  <a
                    href={COMPANY_INFO.brochurePath}
                    download="Gulfasia_Trade_Engineering_Brochure.pdf"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#F5C443]/60 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#F0B429] hover:text-[#062B5A] hover:border-[#F0B429]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Company Brochure (PDF)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Validated Trade RFQ Form */}
            <div className="p-8 lg:col-span-7 lg:p-12">
              {submittedRef ? (
                <div className="py-10">
                  <div className="flex items-center gap-3 text-[#0A3D7A]">
                    <CheckCircle2 className="h-6 w-6 text-[#D4930A]" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-bold text-[#0E2440]">
                      Trade Inquiry Prepared
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#425872]">
                    Reference{' '}
                    <span className="font-mono font-semibold text-[#0A3D7A]">
                      {submittedRef}
                    </span>{' '}
                    has been prepared for{' '}
                    <span className="font-semibold text-[#0E2440]">
                      {quantityMt} MT
                    </span>{' '}
                    of{' '}
                    <span className="font-semibold text-[#0E2440]">{product}</span> ({grade}) via{' '}
                    <span className="font-semibold text-[#0E2440]">
                      {shippingMode}
                    </span>
                    .
                  </p>
                  <p className="mt-3 text-sm text-[#425872]">
                    Send this inquiry directly to our desk via your email client below, or contact{' '}
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="font-mono font-semibold text-[#0A3D7A] underline underline-offset-2"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    /{' '}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-mono font-semibold text-[#0A3D7A] underline underline-offset-2"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                    .
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Gulfasia Trade Engineering,\n\nTrade Inquiry Reference: ${submittedRef}\nCompany: ${companyName}\nContact: ${contactName}\nEmail: ${email}\nPhone: ${phone}\nProduct: ${product}\nGrade: ${grade}\nQuantity: ${quantityMt} MT\nShipping Mode: ${shippingMode}${
                          destinationNotes.trim() ? `\nNotes: ${destinationNotes.trim()}` : ''
                        }`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#1E8E4B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#17723B]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Trade Inquiry (${submittedRef}): ${quantityMt} MT ${product}`
                      )}&body=${encodeURIComponent(
                        `Reference: ${submittedRef}\nCompany: ${companyName}\nContact: ${contactName}\nEmail: ${email}\nPhone: ${phone}\nProduct: ${product}\nGrade: ${grade}\nQuantity: ${quantityMt} MT\nShipping Mode: ${shippingMode}\n\nNotes:\n${destinationNotes}`
                      )}`}
                      className="inline-flex min-h-[44px] items-center rounded-sm bg-[#F0B429] px-6 py-2.5 text-xs font-bold text-[#062B5A] hover:bg-[#DDA015]"
                    >
                      Send via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="inline-flex min-h-[44px] items-center rounded-sm border border-[#CBD7E6] bg-white px-5 py-2.5 text-xs font-semibold text-[#0E2440] hover:bg-[#F4F7FC] cursor-pointer"
                    >
                      Prepare Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#D6E0EE] pb-4">
                    <h3 className="font-display text-xl font-bold text-[#0A3D7A]">
                      Request for Quotation (RFQ)
                    </h3>
                    <p className="mt-1 text-xs text-[#5B728E]">
                      Complete the details below to generate a structured inquiry reference for our trade desk.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="rounded-sm border border-[#D4930A]/40 bg-[#FEF8E7] px-4 py-3 text-xs font-medium text-[#7A5100]"
                    >
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-company"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Company / Organization *
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Horizon Drilling Fluids Ltd"
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-contact"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Contact Person *
                      </label>
                      <input
                        id="rfq-contact"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-email"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Business Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-phone"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] px-3 py-2 font-mono text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-product"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Product / Mineral
                      </label>
                      <select
                        id="rfq-product"
                        value={product}
                        onChange={(e) => setProduct(e.target.value)}
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] bg-white px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      >
                        {PRODUCT_OPTIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-grade"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Grade / Specification
                      </label>
                      <select
                        id="rfq-grade"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] bg-white px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      >
                        <option value="4.20 SG Min.">4.20 SG Min. (API Spec 13A)</option>
                        <option value="4.10 SG Min.">4.10 SG Min. (API Spec 13A)</option>
                        <option value="Custom Buyer Specification">
                          Custom Buyer Specification
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="rfq-quantity"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Required Quantity (MT)
                      </label>
                      <input
                        id="rfq-quantity"
                        type="number"
                        min={1}
                        value={quantityMt}
                        onChange={(e) => setQuantityMt(e.target.value)}
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] px-3 py-2 font-mono text-sm text-[#0E2440] tabular-nums focus:border-[#0A3D7A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="rfq-shipping"
                        className="block text-xs font-semibold text-[#2C4563]"
                      >
                        Packing &amp; Shipment Mode
                      </label>
                      <select
                        id="rfq-shipping"
                        value={shippingMode}
                        onChange={(e) => setShippingMode(e.target.value)}
                        className="mt-1.5 w-full min-h-[42px] rounded-sm border border-[#CBD7E6] bg-white px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                      >
                        <option value="20' HD FCL (27 MT/container)">
                          20&apos; HD FCL (27 MT / 18 × 1.50 MT Big Bags)
                        </option>
                        <option value="Break-bulk vessel">Break-bulk vessel</option>
                        <option value="Custom packing / Domestic">
                          Custom packing / Domestic delivery
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-notes"
                      className="block text-xs font-semibold text-[#2C4563]"
                    >
                      Destination Port &amp; Technical Requirements
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={destinationNotes}
                      onChange={(e) => setDestinationNotes(e.target.value)}
                      placeholder="Specify destination port (FOB / CIF), custom bagging weights, or delivery timeline..."
                      className="mt-1.5 w-full rounded-sm border border-[#CBD7E6] px-3 py-2 text-sm text-[#0E2440] focus:border-[#0A3D7A] focus:outline-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm bg-[#F0B429] px-7 py-3 text-sm font-bold tracking-wide text-[#062B5A] transition-colors hover:bg-[#DDA015] cursor-pointer sm:w-auto"
                    >
                      Submit Trade Inquiry
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
