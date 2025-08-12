'use client';

export default function OurVision() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=futuristic%20garment%20manufacturing%20facility%20with%20sustainable%20practices%2C%20eco-friendly%20textile%20production%2C%20modern%20technology%20integration%2C%20green%20manufacturing%20processes%2C%20innovative%20apparel%20industry%20vision&width=600&height=400&seq=visionimg&orientation=landscape"
              alt="Our Vision"
              className="w-full h-96 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            />
            <div className="absolute inset-0 bg-blue-600/10 rounded-lg"></div>
          </div>

          {/* Right - Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Our Vision
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Our vision is to be the most trusted and innovative apparel solution provider globally, setting new standards in the garment manufacturing industry through excellence, reliability, and forward-thinking approaches.
              </p>
              <p>
                We are committed to maintaining the highest ethical standards in all our operations, ensuring fair labor practices, sustainable manufacturing processes, and responsible sourcing of materials.
              </p>
              <p>
                Sustainability is at the core of our vision. We continuously invest in eco-friendly technologies and processes that minimize our environmental impact while maximizing the quality and durability of our products.
              </p>
              <p>
                We believe in building long-term client relationships based on mutual trust, transparency, and shared success. Our goal is to become an extension of our clients' teams, understanding their needs and exceeding their expectations consistently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}