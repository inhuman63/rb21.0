'use client';

import { useState, useEffect } from 'react';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://readdy.ai/api/search-image?query=modern%20garment%20manufacturing%20factory%20floor%20with%20professional%20workers%20in%20clean%20environment%2C%20industrial%20textile%20machinery%2C%20bright%20lighting%2C%20professional%20atmosphere%2C%20clean%20and%20organized%20workspace&width=1200&height=600&seq=hero1&orientation=landscape',
      title: 'One stop garments solution in Bangladesh',
      subtitle: 'Complete apparel manufacturing and sourcing services'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=textile%20quality%20control%20process%20with%20professional%20inspectors%20examining%20fabric%20samples%2C%20modern%20quality%20assurance%20laboratory%2C%20professional%20lighting%2C%20clean%20workspace%20with%20fabric%20rolls%20and%20testing%20equipment&width=1200&height=600&seq=hero2&orientation=landscape',
      title: 'Sourcing, Manufacturing, Developing, Quality Assurance',
      subtitle: 'Excellence in every step of production'
    },
    {
      image: 'https://readdy.ai/api/search-image?query=elegant%20fashion%20design%20studio%20with%20sketches%20and%20fabric%20samples%2C%20professional%20designers%20working%20on%20garment%20patterns%2C%20modern%20workspace%20with%20good%20lighting%2C%20creative%20environment%20for%20clothing%20design&width=1200&height=600&seq=hero3&orientation=landscape',
      title: 'Rabexon Fashion and Design - Since 2005',
      subtitle: 'Two decades of trusted partnership'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[600px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
            index === currentSlide ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative h-full flex items-center px-6">
            <div className="max-w-6xl mx-auto w-full">
              <div className="text-white max-w-2xl">
                <h1 className="text-5xl font-bold mb-4 animate-fade-in-up">
                  {slide.title}
                </h1>
                <p className="text-xl mb-8 animate-fade-in-up animation-delay-300">
                  {slide.subtitle}
                </p>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors animate-fade-in-up animation-delay-600 whitespace-nowrap cursor-pointer">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors cursor-pointer"
      >
        <i className="ri-arrow-left-s-line w-6 h-6 flex items-center justify-center"></i>
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-colors cursor-pointer"
      >
        <i className="ri-arrow-right-s-line w-6 h-6 flex items-center justify-center"></i>
      </button>
    </div>
  );
}