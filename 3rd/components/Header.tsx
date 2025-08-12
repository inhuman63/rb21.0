'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
  ];

  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  function handleSelectLanguage(lang: (typeof languages)[number]) {
    setSelectedLanguage(lang);
    setLanguageOpen(false);
    alert(`[Demo] Language set to ${lang.name}`);
  }

  function onEscClose(e: React.KeyboardEvent) {
    if (e.key === 'Escape') {
      setLanguageOpen(false);
      setMobileMenuOpen(false);
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm" onKeyDown={onEscClose}>
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo + Location */}
          <div className="flex flex-col items-start">
            <Link href="/" className="flex items-center">
              <img
                src="https://static.readdy.ai/image/03104791d30458891c363c396d193643/641f8d864553a6dd7543f5ed4c3e2f83.png"
                alt="Rabexon Limited"
                className="h-10 w-auto"
              />
            </Link>
            <div className="mt-1 flex items-center text-sm text-gray-600">
              <i className="ri-map-pin-line mr-1 flex h-4 w-4 items-center justify-center"></i>
              Dhaka, Bangladesh
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-8 lg:flex">
            <Link href="/" className="cursor-pointer whitespace-nowrap text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" className="cursor-pointer whitespace-nowrap text-gray-700 hover:text-blue-600">
              About Us
            </Link>
            <Link href="/services" className="cursor-pointer whitespace-nowrap text-gray-700 hover:text-blue-600">
              Our Services
            </Link>

            {/* Products (CSS-only hover + absolute positioning) */}
            <div className="relative group">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded="false"
                className="flex items-center cursor-pointer whitespace-nowrap text-gray-700 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                Products
                <i className="ri-arrow-down-s-line ml-1 flex h-4 w-4 items-center justify-center"></i>
              </button>

              {/* Visible on hover/focus-within so mouse can move into panel */}
              <div
                className="invisible absolute left-0 top-full z-50 mt-2 w-40 rounded-lg bg-white py-2 opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                role="menu"
              >
                <Link href="/products/men" className="block cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50" role="menuitem">
                  Men
                </Link>
                <Link href="/products/women" className="block cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50" role="menuitem">
                  Women
                </Link>
                <Link href="/products/kid" className="block cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-50" role="menuitem">
                  Kid
                </Link>
              </div>
            </div>

            <Link href="/contact" className="cursor-pointer whitespace-nowrap text-gray-700 hover:text-blue-600">
              Contact Us
            </Link>

            {/* Language Dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={languageOpen}
                onClick={() => setLanguageOpen((o) => !o)}
                className="flex items-center cursor-pointer whitespace-nowrap text-gray-700 hover:text-blue-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <span className="mr-2">{selectedLanguage.flag}</span>
                {selectedLanguage.name}
                <i className="ri-arrow-down-s-line ml-1 flex h-4 w-4 items-center justify-center"></i>
              </button>

              <div
                className={`absolute right-0 top-full z-50 mt-2 w-48 rounded-lg bg-white py-2 shadow-lg ${languageOpen ? 'block' : 'hidden'}`}
                role="listbox"
              >
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => handleSelectLanguage(lang)}
                    className="flex w-full items-center cursor-pointer px-4 py-2 text-left text-gray-700 hover:bg-gray-50"
                    role="option"
                    aria-selected={selectedLanguage.code === lang.code}
                  >
                    <span className="mr-2">{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/client-portal"
              className="cursor-pointer whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Client Portal
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="cursor-pointer lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            {mounted ? (
              <i
                className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} flex h-6 w-6 items-center justify-center transition-all duration-300`}
              ></i>
            ) : (
              <i className="ri-menu-line flex h-6 w-6 items-center justify-center"></i>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mounted && (
        <div
          id="mobile-nav"
          className={`lg:hidden border-t border-gray-200 bg-white shadow-lg transition-all duration-200 ${
            mobileMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <div className="space-y-4 px-6 py-4">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block cursor-pointer py-2 text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block cursor-pointer py-2 text-gray-700 hover:text-blue-600">
              About Us
            </Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} className="block cursor-pointer py-2 text-gray-700 hover:text-blue-600">
              Our Services
            </Link>

            {/* Mobile Products Section */}
            <div className="py-2">
              <div className="mb-2 font-medium text-gray-900">Products</div>
              <div className="ml-4 space-y-2">
                <Link href="/products/men" onClick={() => setMobileMenuOpen(false)} className="block cursor-pointer py-1 text-gray-600 hover:text-blue-600">
                  Men
                </Link>
                <Link href="/products/women" onClick={() => setMobileMenuOpen(false)} className="block cursor-pointer py-1 text-gray-600 hover:text-blue-600">
                  Women
                </Link>
                <Link href="/products/kid" onClick={() => setMobileMenuOpen(false)} className="block cursor-pointer py-1 text-gray-600 hover:text-blue-600">
                  Kid
                </Link>
              </div>
            </div>

            {/* Mobile Language Section */}
            <div className="py-2">
              <div className="mb-2 font-medium text-gray-900">Language</div>
              <div className="ml-4 space-y-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => {
                      handleSelectLanguage(lang);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center cursor-pointer py-1 text-gray-600 hover:text-blue-600"
                  >
                    <span className="mr-2">{lang.flag}</span>
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            <Link
              href="/client-portal"
              onClick={() => setMobileMenuOpen(false)}
              className="block cursor-pointer rounded-lg bg-blue-600 px-4 py-3 text-center text-white hover:bg-blue-700"
            >
              Client Portal
            </Link>
          </div>
        </div>
      )}

      {/* Mobile Menu Overlay (tap to close) */}
      {mounted && mobileMenuOpen && (
        <button
          aria-label="Close menu overlay"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/25 lg:hidden"
        />
      )}
    </header>
  );
}
