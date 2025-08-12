'use client';

import Header from '../components/Header';
import HeroSlider from '../components/HeroSlider';
import WelcomeSection from '../components/WelcomeSection';
import ClientsSection from '../components/ClientsSection';
import CertifiedSection from '../components/CertifiedSection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSlider />
      <WelcomeSection />
      <ClientsSection />
      <CertifiedSection />
      <Footer />
    </div>
  );
}