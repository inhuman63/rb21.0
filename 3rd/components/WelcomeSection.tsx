'use client';

export default function WelcomeSection() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20garment%20factory%20workers%20operating%20modern%20sewing%20machines%20in%20well-lit%20manufacturing%20facility%2C%20clean%20industrial%20environment%2C%20focused%20workers%20in%20uniform%2C%20high%20quality%20textile%20production&width=300&height=400&seq=welcome1&orientation=portrait"
                alt="Manufacturing"
                className="w-full h-64 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
              <img
                src="https://readdy.ai/api/search-image?query=colorful%20fabric%20rolls%20and%20textile%20materials%20arranged%20in%20modern%20warehouse%2C%20variety%20of%20high%20quality%20fabrics%2C%20organized%20storage%20system%2C%20bright%20industrial%20lighting%2C%20professional%20textile%20sourcing&width=300&height=300&seq=welcome2&orientation=squarish"
                alt="Materials"
                className="w-full h-48 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
            <div className="pt-8">
              <img
                src="https://readdy.ai/api/search-image?query=quality%20control%20inspector%20examining%20finished%20garments%20with%20professional%20equipment%2C%20detailed%20fabric%20inspection%20process%2C%20clean%20laboratory%20environment%2C%20modern%20quality%20assurance%20procedures&width=300&height=500&seq=welcome3&orientation=portrait"
                alt="Quality Control"
                className="w-full h-80 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Welcome to Rabexon
            </h2>
            <h3 className="text-2xl font-semibold text-blue-600 mb-6">
              About our company
            </h3>
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              <p>
                Since 2005, Rabexon has been Bangladesh's trusted partner in garment manufacturing and sourcing solutions. We specialize in providing comprehensive apparel services from initial design concepts to final product delivery.
              </p>
              <p>
                Our state-of-the-art facilities in Dhaka combine traditional craftsmanship with modern technology to deliver exceptional quality garments for international markets. We serve clients worldwide with dedication to excellence and timely delivery.
              </p>
              <p>
                With expertise in men's, women's, and children's apparel, we offer complete solutions including sourcing, manufacturing, quality assurance, and logistics support. Our experienced team ensures every product meets international standards.
              </p>
            </div>
            <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors whitespace-nowrap cursor-pointer">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}