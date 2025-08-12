'use client';

import { useState, useEffect } from 'react';

export default function CertifiedSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const certifications = [
    {
      name: 'ISO 9001:2015',
      logo: 'https://readdy.ai/api/search-image?query=ISO%209001%20quality%20management%20certification%20logo%2C%20official%20international%20standards%20organization%20emblem%2C%20blue%20and%20white%20colors%2C%20professional%20certification%20badge&width=200&height=100&seq=cert1&orientation=landscape'
    },
    {
      name: 'WRAP Certified',
      logo: 'https://readdy.ai/api/search-image?query=WRAP%20certification%20logo%20for%20responsible%20manufacturing%2C%20worldwide%20responsible%20apparel%20production%20badge%2C%20green%20and%20blue%20colors%2C%20official%20compliance%20emblem&width=200&height=100&seq=cert2&orientation=landscape'
    },
    {
      name: 'BSCI Compliant',
      logo: 'https://readdy.ai/api/search-image?query=BSCI%20business%20social%20compliance%20initiative%20logo%2C%20ethical%20manufacturing%20certification%20badge%2C%20red%20and%20blue%20colors%2C%20professional%20compliance%20emblem&width=200&height=100&seq=cert3&orientation=landscape'
    },
    {
      name: 'OEKO-TEX Standard',
      logo: 'https://readdy.ai/api/search-image?query=OEKO-TEX%20standard%20100%20textile%20certification%20logo%2C%20eco-friendly%20fabric%20testing%20badge%2C%20green%20and%20white%20colors%2C%20environmental%20safety%20emblem&width=200&height=100&seq=cert4&orientation=landscape'
    },
    {
      name: 'GOTS Certified',
      logo: 'https://readdy.ai/api/search-image?query=GOTS%20global%20organic%20textile%20standard%20certification%20logo%2C%20organic%20cotton%20manufacturing%20badge%2C%20green%20and%20white%20colors%2C%20sustainable%20textile%20emblem&width=200&height=100&seq=cert5&orientation=landscape'
    },
    {
      name: 'Fair Trade Certified',
      logo: 'https://readdy.ai/api/search-image?query=Fair%20Trade%20certification%20logo%20for%20ethical%20manufacturing%2C%20responsible%20sourcing%20badge%2C%20blue%20and%20green%20colors%2C%20social%20responsibility%20emblem&width=200&height=100&seq=cert6&orientation=landscape'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.max(1, certifications.length - 3));
    }, 3500);
    return () => clearInterval(timer);
  }, [certifications.length]);

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Certified Associates
          </h2>
          <p className="text-xl text-gray-600">
            Committed to international standards and ethical practices
          </p>
        </div>

        {/* Desktop Slider */}
        <div className="hidden md:block relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
          >
            {certifications.map((cert, index) => (
              <div key={index} className="w-1/3 flex-shrink-0 px-4">
                <div className="bg-white rounded-lg p-8 h-32 flex items-center justify-center hover:shadow-lg transition-shadow border border-gray-100">
                  <img
                    src={cert.logo}
                    alt={cert.name}
                    className="max-w-full max-h-full object-contain hover:scale-105 transition-transform"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Grid */}
        <div className="md:hidden grid grid-cols-2 gap-4">
          {certifications.slice(0, 4).map((cert, index) => (
            <div key={index} className="bg-white rounded-lg p-6 h-24 flex items-center justify-center border border-gray-100">
              <img
                src={cert.logo}
                alt={cert.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="hidden md:flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.max(1, certifications.length - 3) }, (_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                index === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}