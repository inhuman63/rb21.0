'use client';

export default function ServicesGrid() {
  const services = [
    {
      id: 1,
      title: "Product Sourcing",
      description: "We help clients find the best materials and products.",
      image: "https://readdy.ai/api/search-image?query=professional%20product%20sourcing%20team%20examining%20fabric%20samples%20and%20materials%20in%20modern%20sourcing%20office%2C%20international%20textile%20sourcing%2C%20quality%20material%20selection%20process%2C%20clean%20industrial%20environment&width=400&height=300&seq=productsourcing&orientation=landscape",
      icon: "ri-search-2-line"
    },
    {
      id: 2,
      title: "Sample Development",
      description: "From concept to physical sample, we bring your design to life.",
      image: "https://readdy.ai/api/search-image?query=skilled%20designers%20creating%20garment%20samples%20and%20prototypes%2C%20fashion%20design%20development%20process%2C%20pattern%20making%20and%20sample%20creation%2C%20modern%20design%20studio%20environment&width=400&height=300&seq=sampledevelopment&orientation=landscape",
      icon: "ri-palette-line"
    },
    {
      id: 3,
      title: "Garment Manufacturing",
      description: "Full-scale production across all apparel categories.",
      image: "https://readdy.ai/api/search-image?query=large%20scale%20garment%20manufacturing%20facility%20with%20modern%20sewing%20machines%2C%20efficient%20production%20line%2C%20skilled%20workers%20creating%20quality%20apparel%2C%20organized%20factory%20floor&width=400&height=300&seq=manufacturing&orientation=landscape",
      icon: "ri-shirt-line"
    },
    {
      id: 4,
      title: "Quality Assurance",
      description: "Strict multi-stage quality checks before shipment.",
      image: "https://readdy.ai/api/search-image?query=detailed%20quality%20control%20inspection%20process%2C%20professional%20quality%20assurance%20team%20checking%20garments%2C%20precise%20measurement%20and%20testing%20equipment%2C%20quality%20standards%20verification&width=400&height=300&seq=qualityassurance&orientation=landscape",
      icon: "ri-shield-check-line"
    },
    {
      id: 5,
      title: "Fabric & Trim Sourcing",
      description: "Trusted sources for high-quality fabrics and accessories.",
      image: "https://readdy.ai/api/search-image?query=extensive%20fabric%20and%20trim%20sourcing%20warehouse%2C%20colorful%20fabric%20rolls%20and%20textile%20accessories%2C%20organized%20material%20storage%2C%20high-quality%20fabric%20selection%20process&width=400&height=300&seq=fabricsourcing&orientation=landscape",
      icon: "ri-scissors-2-line"
    },
    {
      id: 6,
      title: "Printing & Embroidery",
      description: "Custom printing, embroidery, and surface treatments.",
      image: "https://readdy.ai/api/search-image?query=modern%20printing%20and%20embroidery%20workshop%2C%20custom%20garment%20decoration%20services%2C%20digital%20printing%20machines%20and%20embroidery%20equipment%2C%20creative%20textile%20surface%20treatments&width=400&height=300&seq=printing&orientation=landscape",
      icon: "ri-brush-3-line"
    },
    {
      id: 7,
      title: "Packaging Solutions",
      description: "Branded, eco-friendly, and custom packaging services.",
      image: "https://readdy.ai/api/search-image?query=eco-friendly%20garment%20packaging%20solutions%2C%20custom%20branded%20packaging%20design%2C%20sustainable%20packaging%20materials%2C%20organized%20packaging%20and%20labeling%20facility&width=400&height=300&seq=packaging&orientation=landscape",
      icon: "ri-gift-line"
    },
    {
      id: 8,
      title: "Logistics & Shipping",
      description: "International freight forwarding and export support.",
      image: "https://readdy.ai/api/search-image?query=international%20shipping%20and%20logistics%20operations%2C%20freight%20forwarding%20services%2C%20cargo%20containers%20and%20export%20documentation%2C%20efficient%20supply%20chain%20management&width=400&height=300&seq=logistics&orientation=landscape",
      icon: "ri-truck-line"
    },
    {
      id: 9,
      title: "Private Label & OEM Service",
      description: "We offer branding, labeling, and full OEM solutions.",
      image: "https://readdy.ai/api/search-image?query=private%20label%20and%20OEM%20garment%20services%2C%20custom%20branding%20and%20labeling%20solutions%2C%20personalized%20apparel%20manufacturing%2C%20brand%20development%20process&width=400&height=300&seq=privatelabel&orientation=landscape",
      icon: "ri-price-tag-3-line"
    }
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Complete Apparel Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From initial design to final delivery, we provide comprehensive services that cover every aspect of garment production and sourcing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden border border-gray-100"
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  <i className={`${service.icon} w-6 h-6 flex items-center justify-center`}></i>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Hover Effect Line */}
                <div className="mt-4 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our experienced team is ready to help you bring your apparel vision to life with our comprehensive manufacturing and sourcing solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap cursor-pointer">
                Get Quote
              </button>
              <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 transition-colors whitespace-nowrap cursor-pointer">
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}