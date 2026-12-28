import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PortfolioShowcase from './components/PortfolioShowcase';
import LocationStatement from './components/LocationStatement';
import PackagesSection from './components/PackagesSection';
import AboutDesigner from './components/AboutDesigner';
import ProcessSection from './components/ProcessSection';
import WhyChooseUs from './components/WhyChooseUs';
import TestimonialsSection from './components/TestimonialsSection';
import EnquirySection from './components/EnquirySection';
import Footer from './components/Footer';

export default function App() {
  const [selectedPackageId, setSelectedPackageId] = useState('2bhk');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRequestEstimate = (packageId) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    scrollToSection('enquiry');
  };

  const handleSelectCategory = (category) => {
    if (category.packageId) {
      setSelectedPackageId(category.packageId);
    }
    scrollToSection(category.targetId);
  };

  return (
    <div>
      <Navbar
        onBookClick={() => scrollToSection('enquiry')}
        onEstimateClick={() => scrollToSection('packages')}
      />
      <main>
        <Hero
          onEstimateClick={() => scrollToSection('packages')}
          onBookClick={() => scrollToSection('enquiry')}
        />
        <PortfolioShowcase
          onExplorePackages={() => scrollToSection('packages')}
        />
        <LocationStatement onSelectCategory={handleSelectCategory} />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={setSelectedPackageId}
          onRequestEstimate={handleRequestEstimate}
        />
        <AboutDesigner onConsultClick={() => scrollToSection('enquiry')} />
        <ProcessSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <EnquirySection preselectedPackageId={selectedPackageId} />
      </main>
      <Footer />
    </div>
  );
}
