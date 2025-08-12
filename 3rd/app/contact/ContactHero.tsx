'use client';

import Link from 'next/link';

export default function ContactHero() {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-blue-100 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-blue-600 cursor-pointer">
            Home
          </Link>
          <i className="ri-arrow-right-s-line w-4 h-4 flex items-center justify-center mx-2"></i>
          <span className="text-blue-600 font-medium">Contact Us</span>
        </nav>

        {/* Hero Content */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to start your next project? Get in touch with our expert team. We're here to help you with all your garment sourcing and manufacturing needs.
          </p>
        </div>
      </div>
    </section>
  );
}