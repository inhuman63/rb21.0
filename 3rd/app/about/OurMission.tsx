'use client';

export default function OurMission() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Our Mission
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                We aim to deliver top-tier garments by continuously optimizing our supply chain, ensuring complete compliance with international standards, and investing strategically in our people and cutting-edge technology.
              </p>
              <p>
                Our mission encompasses providing comprehensive solutions that cover every aspect of garment production - from initial design and material sourcing to manufacturing, quality control, and timely delivery.
              </p>
              <p>
                We are committed to staying eco-conscious in all our operations, implementing sustainable practices that protect the environment while maintaining the highest quality standards our clients expect.
              </p>
              <p>
                By fostering innovation and embracing new technologies, we continuously improve our processes to offer more efficient, cost-effective, and environmentally responsible manufacturing solutions.
              </p>
              <p>
                Our people are our greatest asset. We invest in their development, provide safe working conditions, and create an environment where creativity and excellence thrive.
              </p>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <img
              src="https://readdy.ai/api/search-image?query=advanced%20garment%20production%20line%20with%20quality%20control%20processes%2C%20modern%20textile%20technology%2C%20efficient%20supply%20chain%20operations%2C%20eco-friendly%20manufacturing%20equipment%2C%20professional%20industrial%20setting&width=600&height=400&seq=missionimg&orientation=landscape"
              alt="Our Mission"
              className="w-full h-96 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
            />
            <div className="absolute inset-0 bg-green-600/10 rounded-lg"></div>
          </div>
        </div>
      </div>
    </section>
  );
}