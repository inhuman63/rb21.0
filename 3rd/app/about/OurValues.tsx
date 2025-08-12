'use client';

export default function OurValues() {
  const values = [
    {
      title: "Integrity",
      description: "Transparent and honest in every deal. We believe in building trust through clear communication, fair pricing, and reliable service delivery.",
      image: "https://readdy.ai/api/search-image?query=professional%20business%20handshake%20between%20international%20partners%2C%20trust%20and%20integrity%20in%20garment%20industry%2C%20transparent%20business%20dealings%2C%20honest%20partnership%20agreement%2C%20clean%20office%20environment&width=500&height=350&seq=integrity&orientation=landscape"
    },
    {
      title: "Innovation",
      description: "Embracing change and new ideas. We continuously explore new technologies, designs, and processes to stay ahead in the competitive apparel industry.",
      image: "https://readdy.ai/api/search-image?query=innovative%20textile%20design%20technology%2C%20modern%20garment%20design%20software%2C%20creative%20fashion%20development%20process%2C%20cutting-edge%20apparel%20manufacturing%20technology%2C%20futuristic%20design%20workspace&width=500&height=350&seq=innovation&orientation=landscape"
    },
    {
      title: "Quality",
      description: "No compromise on quality. Every garment undergoes rigorous quality checks to ensure it meets our high standards and exceeds client expectations.",
      image: "https://readdy.ai/api/search-image?query=detailed%20quality%20inspection%20of%20garments%2C%20professional%20quality%20control%20process%2C%20meticulous%20fabric%20examination%2C%20high-standard%20quality%20assurance%20procedures%2C%20precision%20testing%20equipment&width=500&height=350&seq=quality&orientation=landscape"
    },
    {
      title: "Sustainability",
      description: "Eco-friendly and ethical focus. We are committed to sustainable practices that protect our environment and ensure ethical treatment of all stakeholders.",
      image: "https://readdy.ai/api/search-image?query=sustainable%20garment%20manufacturing%20with%20eco-friendly%20practices%2C%20green%20textile%20production%2C%20renewable%20energy%20in%20factory%2C%20environmental%20protection%20measures%2C%20ethical%20manufacturing%20processes&width=500&height=350&seq=sustainability&orientation=landscape"
    },
    {
      title: "Client-First",
      description: "Your satisfaction is our goal. We prioritize client needs, maintain open communication, and work tirelessly to deliver solutions that drive your success.",
      image: "https://readdy.ai/api/search-image?query=customer%20service%20excellence%20in%20garment%20industry%2C%20client%20consultation%20meeting%2C%20personalized%20service%20delivery%2C%20satisfied%20international%20clients%2C%20professional%20client%20relationship%20management&width=500&height=350&seq=clientfirst&orientation=landscape"
    }
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Values
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            The principles that guide everything we do and define who we are as a company
          </p>
        </div>

        <div className="space-y-20">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Image */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''} relative`}>
                <img
                  src={value.image}
                  alt={value.title}
                  className="w-full h-72 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                />
                <div className="absolute inset-0 bg-blue-600/5 rounded-lg"></div>
              </div>

              {/* Text Content */}
              <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} space-y-6`}>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900">{value.title}</h3>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}