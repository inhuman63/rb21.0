'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import AboutHero from './AboutHero';
import WhoWeAre from './WhoWeAre';
import OurVision from './OurVision';
import OurMission from './OurMission';
import OurValues from './OurValues';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <AboutHero />
      <WhoWeAre />
      <OurVision />
      <OurMission />
      <OurValues />
      <Footer />
    </div>
  );
}