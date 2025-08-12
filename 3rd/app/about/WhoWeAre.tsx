'use client';

export default function WhoWeAre() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">
              Who We Are?
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Rabexon is a leading apparel sourcing partner from Bangladesh, delivering premium quality garments worldwide. With over 20 years of experience in the textile industry, we have established ourselves as a reliable and innovative manufacturing partner.
              </p>
              <p>
                We specialize in Men's, Women's, and Kids' wear, combining exceptional design capabilities, product development expertise, and rigorous quality assurance processes. Our comprehensive approach ensures that every garment meets international standards and exceeds client expectations.
              </p>
              <p>
                Based in Dhaka, Bangladesh, we leverage our strategic location, skilled workforce, and state-of-the-art facilities to provide cost-effective solutions without compromising on quality. Our team of experienced professionals works closely with clients to bring their vision to life.
              </p>
              <p>
                From initial concept development to final product delivery, we offer end-to-end solutions that streamline the manufacturing process and ensure timely delivery to markets across the globe.
              </p>
            </div>
          </div>

          {/* Right - 2 Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="https://readdy.ai/api/search-image?query=professional%20garment%20factory%20interior%20with%20modern%20machinery%20and%20skilled%20workers%20in%20Bangladesh%2C%20clean%20industrial%20environment%2C%20high-tech%20sewing%20equipment%2C%20organized%20workspace%2C%20quality%20manufacturing%20facility&width=280&height=350&seq=whoweareimg1&orientation=portrait"
                alt="Manufacturing Facility"
                className="w-full h-64 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              />
            </div>
            <div className="pt-8">
              <img
                src="https://readdy.ai/api/search-image?query=diverse%20team%20of%20garment%20designers%20and%20quality%20control%20experts%20working%20together%20in%20modern%20office%2C%20professional%20collaboration%2C%20design%20development%20process%2C%20international%20apparel%20sourcing%20team&width=280&height=400&seq=whoweareimg2&orientation=portrait"
                alt="Our Team"
                className="w-full h-80 object-cover object-top rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}