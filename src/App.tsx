// Gulfasia Trade Engineering Pvt Ltd — main application entry
import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutCapabilities } from './components/AboutCapabilities';
import { ContactSection, type QuotePrefill } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IndustriesSection } from './components/IndustriesSection';
import { LogisticsSection } from './components/LogisticsSection';
import { Navbar } from './components/Navbar';
import {
  ProductsSection,
  type CategoryFilter,
} from './components/ProductsSection';
import { TechnicalSpecsSection } from './components/TechnicalSpecsSection';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>('All Minerals');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => scrollToSection('contact');

  const handleSelectSector = (category: CategoryFilter) => {
    setActiveCategory(category);
    scrollToSection('products');
  };

  const handleSelectMineralForQuote = (mineralName: string) => {
    setQuotePrefill({
      product: mineralName,
      grade: mineralName.includes('Barite')
        ? '4.20 SG Min.'
        : 'Custom Buyer Specification',
      quantityMt: '270',
      shippingMode: "20' HD FCL (27 MT/container)",
      nonce: Date.now(),
    });
    scrollToContact();
  };

  const handleApplyLoadToQuote = (params: {
    product: string;
    grade: string;
    quantityMt: string;
    shippingMode: string;
  }) => {
    setQuotePrefill({
      ...params,
      nonce: Date.now(),
    });
    scrollToContact();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0E2440]">
        <Navbar onRequestQuote={scrollToContact} />
        <main>
          <HeroSection onRequestQuote={scrollToContact} />
          <AboutCapabilities />
          <IndustriesSection onSelectSector={handleSelectSector} />
          <ProductsSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectMineralForQuote={handleSelectMineralForQuote}
          />
          <TechnicalSpecsSection />
          <LogisticsSection onApplyLoadToQuote={handleApplyLoadToQuote} />
          <ContactSection prefill={quotePrefill} />
        </main>
        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
