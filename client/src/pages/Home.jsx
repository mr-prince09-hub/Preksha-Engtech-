import React from 'react';
import Hero from '../components/Hero.jsx';
import AboutPreview from '../components/AboutPreview.jsx';
import ServicesSection from '../components/ServicesSection.jsx';
import CapabilitiesSection from '../components/CapabilitiesSection.jsx';
import ProductsSection from '../components/ProductsSection.jsx';
import IndustriesSection from '../components/IndustriesSection.jsx';
import ProcessSection from '../components/ProcessSection.jsx';
import QuoteCTA from '../components/QuoteCTA.jsx';
import ContactSection from '../components/ContactSection.jsx';

function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <ServicesSection />
      <CapabilitiesSection />
      <ProductsSection />
      <IndustriesSection />
      <ProcessSection />
      <QuoteCTA />
      <ContactSection />
    </main>
  );
}

export default Home;