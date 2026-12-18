'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Phone,
  Mail,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import KleanKartLogo from './KleanKartLogo';
import { ALL_PAGES, COMPANY, ROUTES } from '../data/kleanKartData';

export default function SiteHeader({ showUtilityBar = true }) {
  const pathname = usePathname() || '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const dropdownRef = useRef(null);

  const serviceLinks = ALL_PAGES.filter((p) => p.group === 'services');
  const locationLinks = ALL_PAGES.filter((p) => p.group === 'locations');

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isServiceActive = serviceLinks.some((s) => s.path === pathname);
  const isLocationActive = locationLinks.some((l) => l.path === pathname);

  return (
    <div className="bg-[#5B46F6] text-white">
      {/* Top Utility Bar */}
      {showUtilityBar && (
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] text-white/90">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white/80" />
              <span>{COMPANY.phone}</span>
            </a>
            <a
              href={COMPANY.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white/80" />
              <span>{COMPANY.email}</span>
            </a>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <MapPin className="w-3.5 h-3.5" />
              <span>Kozhikode &amp; Malappuram</span>
            </span>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp KleanKart"
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 px-3 py-1 rounded-full font-semibold transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating White Rounded-Pill Navbar */}
      <div className="relative z-40 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-3">
        <header className="bg-white text-[#111827] rounded-full shadow-[0_14px_40px_rgba(19,21,34,0.16)] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          <Link href={ROUTES.HOME} className="shrink-0 group" aria-label="KleanKart Home">
            <KleanKartLogo theme="light" showTagline size={34} />
          </Link>

          {/* Desktop Nav Links */}
          <nav ref={dropdownRef} className="hidden lg:flex items-center gap-1">
            <Link
              href={ROUTES.HOME}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                pathname === ROUTES.HOME
                  ? 'text-[#5B46F6] bg-[#EEF0FF]'
                  : 'text-[#374151] hover:text-[#5B46F6]'
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                }
                aria-expanded={openDropdown === 'services'}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  isServiceActive
                    ? 'text-[#5B46F6] bg-[#EEF0FF]'
                    : 'text-[#374151] hover:text-[#5B46F6]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'services' && (
                <div className="absolute left-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50">
                  {serviceLinks.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        pathname === item.path
                          ? 'bg-[#5B46F6] text-white'
                          : 'text-[#111827] hover:bg-[#F7F8FC] hover:text-[#5B46F6]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Locations Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'locations' ? null : 'locations'))
                }
                aria-expanded={openDropdown === 'locations'}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  isLocationActive
                    ? 'text-[#5B46F6] bg-[#EEF0FF]'
                    : 'text-[#374151] hover:text-[#5B46F6]'
                }`}
              >
                <span>Locations</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openDropdown === 'locations' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDropdown === 'locations' && (
                <div className="absolute left-0 top-full mt-2 w-68 bg-white rounded-2xl shadow-2xl border border-gray-100 p-2 z-50">
                  {locationLinks.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        pathname === item.path
                          ? 'bg-[#5B46F6] text-white'
                          : 'text-[#111827] hover:bg-[#F7F8FC] hover:text-[#5B46F6]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={ROUTES.PRICING}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                pathname === ROUTES.PRICING
                  ? 'text-[#5B46F6] bg-[#EEF0FF]'
                  : 'text-[#374151] hover:text-[#5B46F6]'
              }`}
            >
              Pricing
            </Link>

            <Link
              href={ROUTES.CONTACT}
              className={`px-3.5 py-2 rounded-full text-sm font-semibold transition-colors ${
                pathname === ROUTES.CONTACT
                  ? 'text-[#5B46F6] bg-[#EEF0FF]'
                  : 'text-[#374151] hover:text-[#5B46F6]'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right CTA + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <Link
              href={ROUTES.BOOK}
              className="hidden sm:inline-flex items-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all"
            >
              <span>Book a Cleaning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 rounded-full bg-[#F7F8FC] hover:bg-[#EEF0FF] text-[#111827] flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 bg-white text-[#111827] rounded-3xl shadow-2xl p-5 space-y-4 border border-gray-100 max-h-[80vh] overflow-y-auto">
            <Link
              href={ROUTES.HOME}
              className={`block px-3.5 py-2.5 rounded-xl text-sm font-bold ${
                pathname === ROUTES.HOME ? 'bg-[#5B46F6] text-white' : 'bg-[#F7F8FC] text-[#111827]'
              }`}
            >
              Home
            </Link>

            <div className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                Services
              </div>
              {serviceLinks.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`block px-3.5 py-2 rounded-xl text-sm font-semibold ${
                    pathname === item.path
                      ? 'bg-[#5B46F6] text-white'
                      : 'text-[#374151] hover:bg-[#F7F8FC]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="space-y-1">
              <div className="px-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                Locations
              </div>
              {locationLinks.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`block px-3.5 py-2 rounded-xl text-sm font-semibold ${
                    pathname === item.path
                      ? 'bg-[#5B46F6] text-white'
                      : 'text-[#374151] hover:bg-[#F7F8FC]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href={ROUTES.PRICING}
                className="text-center px-3.5 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 hover:border-[#5B46F6]"
              >
                Pricing
              </Link>
              <Link
                href={ROUTES.CONTACT}
                className="text-center px-3.5 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 hover:border-[#5B46F6]"
              >
                Contact
              </Link>
            </div>

            <Link
              href={ROUTES.BOOK}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-semibold px-5 py-3 rounded-full transition-colors"
            >
              <span>Book a Cleaning</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
