'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import ServicesHero from './ServicesHero';
import ServicesGrid from './ServicesGrid';

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <ServicesHero />
      <ServicesGrid />
      <Footer />
    </div>
  );
}