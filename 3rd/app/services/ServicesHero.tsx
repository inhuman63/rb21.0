'use client';

import Link from 'next/link';

export default function ServicesHero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-blue-600 cursor-pointer">
            Home
          </Link>
          <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center"></i>
          <span className="text-blue-600">Our Services</span>
        </div>

        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Our Services
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Comprehensive apparel solutions from concept to delivery. We provide end-to-end services that ensure your garments meet the highest international standards while maintaining cost efficiency.
        </p>
        <div className="mt-8">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-sm">
            <i className="ri-award-line w-5 h-5 flex items-center justify-center text-blue-600 mr-2"></i>
            <span className="text-gray-700 font-medium">Trusted by 500+ International Clients</span>
          </div>
        </div>
      </div>
    </section>
  );
}