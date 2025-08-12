'use client';

import Link from 'next/link';

export default function AboutHero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-gray-50 py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center mb-8 text-sm">
          <Link href="/" className="text-gray-600 hover:text-blue-600 cursor-pointer">
            Home
          </Link>
          <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center mx-2 text-gray-400"></i>
          <span className="text-blue-600 font-medium">About Us</span>
        </div>

        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          About Rabexon
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Leading the garment industry in Bangladesh since 2005, we are your trusted partner for premium quality apparel manufacturing and sourcing solutions worldwide.
        </p>
      </div>
    </section>
  );
}