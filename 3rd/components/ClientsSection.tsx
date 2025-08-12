'use client';

import { useState, useEffect } from 'react';

export default function ClientsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const clients = [
    {
      name: 'Global Fashion Co',
      logo: 'https://readdy.ai/api/search-image?query=modern%20professional%20fashion%20brand%20logo%20design%2C%20clean%20minimalist%20corporate%20identity%2C%20blue%20and%20gray%20color%20scheme%2C%20simple%20geometric%20shapes%2C%20premium%20business%20logo&width=200&height=100&seq=client1&orientation=landscape'
    },
    {
      name: 'StyleMax International',
      logo: 'https://readdy.ai/api/search-image?query=elegant%20apparel%20company%20logo%20with%20sophisticated%20typography%2C%20luxury%20fashion%20brand%20identity%2C%20black%20and%20gold%20colors%2C%20professional%20corporate%20design&width=200&height=100&seq=client2&orientation=landscape'
    },
    {
      name: 'Urban Trends Ltd',
      logo: 'https://readdy.ai/api/search-image?query=contemporary%20clothing%20brand%20logo%20design%2C%20modern%20urban%20style%20identity%2C%20green%20and%20white%20color%20palette%2C%20creative%20professional%20logo&width=200&height=100&seq=client3&orientation=landscape'
    },
    {
      name: 'Metro Apparel Group',
      logo: 'https://readdy.ai/api/search-image?query=corporate%20fashion%20company%20logo%2C%20professional%20business%20identity%20design%2C%20navy%20blue%20and%20silver%20colors%2C%20clean%20modern%20typography&width=200&height=100&seq=client4&orientation=landscape'
    },
    {
      name: 'Elite Garments Inc',
      logo: 'https://readdy.ai/api/search-image?query=premium%20clothing%20brand%20logo%2C%20high-end%20fashion%20company%20identity%2C%20burgundy%20and%20cream%20colors%2C%20elegant%20sophisticated%20design&width=200&height=100&seq=client5&orientation=landscape'
    },
    {
      name: 'Fashion Forward Co',
      logo: 'https://readdy.ai/api/search-image?query=trendy%20apparel%20brand%20logo%20design%2C%20modern%20fashion%20company%20identity%2C%20purple%20and%20pink%20gradient%20colors%2C%20creative%20contemporary%20style&width=200&height=100&seq=client6&orientation=landscape'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.max(1, clients.length - 3));
    }, 3000);
    return () => clearInterval(timer);
  }, [clients.length]);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Clients
          </h2>
          <p className="text-xl text-gray-600">
            Trusted by leading fashion brands worldwide
          </p>
        </div>

        {/* Desktop Slider */}
        <div className="hidden md:block relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 33.333}%)` }}
          >
            {clients.map((client, index) => (
              <div key={index} className="w-1/3 flex-shrink-0 px-4">
                <div className="bg-gray-50 rounded-lg p-8 h-32 flex items-center justify-center hover:shadow-lg transition-shadow">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain filter grayscale hover:grayscale-0 transition-all"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Grid */}
        <div className="md:hidden grid grid-cols-2 gap-4">
          {clients.slice(0, 4).map((client, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 h-24 flex items-center justify-center">
              <img
                src={client.logo}
                alt={client.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="hidden md:flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.max(1, clients.length - 3) }, (_, index) => (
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