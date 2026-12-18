import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Globe,
  MessageCircle,
} from 'lucide-react';
import KleanKartLogo from './KleanKartLogo';
import { ALL_PAGES, COMPANY, ROUTES } from '../data/kleanKartData';

export default function SiteFooter({
  ctaTitle = 'Join Happy Families Across Kozhikode & Malappuram!',
  ctaSubtitle = 'Same-week appointments for apartments, Kerala villas, and NRI pre-return deep cleans. Get an instant free estimate in seconds.',
  ctaHref = ROUTES.BOOK,
}) {
  const serviceLinks = ALL_PAGES.filter((p) => p.group === 'services');
  const locationAndPlanLinks = [
    ...ALL_PAGES.filter((p) => p.group === 'locations'),
    { label: 'Pricing', path: ROUTES.PRICING },
    { label: 'Book a Cleaning', path: ROUTES.BOOK },
    { label: 'Contact', path: ROUTES.CONTACT },
  ];

  return (
    <>
      {/* Bottom Conversion Banner matching reference-site */}
      <section className="bg-gradient-to-r from-[#4732E0] via-[#5B46F6] to-[#7461FF] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 py-14 lg:py-20 space-y-5 relative z-10">
              <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-white/80">
                {COMPANY.tagline}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.15] tracking-tight">
                {ctaTitle}
              </h2>
              <p className="text-white/85 text-base sm:text-lg max-w-xl leading-relaxed">
                {ctaSubtitle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center gap-2.5 bg-white text-[#5B46F6] hover:bg-[#F7F8FC] font-bold text-sm sm:text-base px-8 py-4 rounded-full shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  <span>Book Your Cleaning</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 hover:bg-white/10 text-white font-semibold text-sm sm:text-base px-6 py-4 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative flex justify-center lg:justify-end self-end">
              <div className="relative w-full max-w-sm lg:max-w-md pt-4 lg:pt-6">
                <div className="rounded-t-[36px] overflow-hidden shadow-2xl border-4 border-white/20 bg-white/10">
                  <Image
                    src="/images/service-move-in-cleaning.jpg"
                    alt="Uniformed KleanKart cleaning specialist in navy blue polo"
                    width={640}
                    height={480}
                    className="w-full h-72 sm:h-80 lg:h-[320px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean White 4-Column Footer */}
      <footer className="bg-white pt-16 pb-24 md:pb-10 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gray-100">
            {/* Column 1: Brand Bio */}
            <div className="lg:col-span-4 space-y-5">
              <Link href={ROUTES.HOME} className="inline-block">
                <KleanKartLogo theme="light" showTagline size={36} />
              </Link>

              <p className="text-sm text-[#6B7280] leading-relaxed max-w-sm">
                {COMPANY.fullName} delivers dependable house, bathroom, kitchen, move-in, and NRI
                home cleaning across Kozhikode (Calicut) and Malappuram—with trained staff in
                signature navy blue polos.
              </p>

              <div className="flex items-center gap-2.5">
                <a
                  href={COMPANY.phoneHref}
                  aria-label="Call KleanKart"
                  className="w-9 h-9 rounded-full bg-[#EEF0FF] hover:bg-[#5B46F6] text-[#5B46F6] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp KleanKart"
                  className="w-9 h-9 rounded-full bg-[#EEF0FF] hover:bg-[#5B46F6] text-[#5B46F6] hover:text-white flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY.emailHref}
                  aria-label="Email KleanKart"
                  className="w-9 h-9 rounded-full bg-[#EEF0FF] hover:bg-[#5B46F6] text-[#5B46F6] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Services */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#111827]">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm">
                {serviceLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="text-[#6B7280] hover:text-[#5B46F6] font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Locations & Plans */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#111827]">
                Locations &amp; Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                {locationAndPlanLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={link.path}
                      className="text-[#6B7280] hover:text-[#5B46F6] font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Contact Info */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-[#111827]">
                Contact &amp; Hours
              </h4>
              <ul className="space-y-3 text-sm text-[#6B7280]">
                <li>
                  <a
                    href={COMPANY.phoneHref}
                    className="flex items-start gap-2.5 hover:text-[#5B46F6] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                    <span>{COMPANY.phone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY.emailHref}
                    className="flex items-start gap-2.5 hover:text-[#5B46F6] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                    <span>{COMPANY.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                  <span>{COMPANY.kozhikodeHub}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                  <span>Mon – Sat: 7:30 AM – 7:00 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B7280]">
            <p>
              &copy; {new Date().getFullYear()} {COMPANY.fullName}. All Rights Reserved.
            </p>
            <p className="font-semibold text-[#5B46F6]">{COMPANY.tagline}</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Quick Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 px-3 py-2 flex items-center gap-2 shadow-[0_-8px_24px_rgba(19,21,34,0.08)]">
        <a
          href={COMPANY.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full border border-[#5B46F6]/30 text-[#5B46F6] font-bold text-xs"
        >
          <Phone className="w-3.5 h-3.5" />
          <span>Call</span>
        </a>
        <a
          href={COMPANY.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-emerald-600 text-white font-bold text-xs"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <Link
          href={ROUTES.BOOK}
          className="flex-[1.3] inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-[#5B46F6] text-white font-bold text-xs"
        >
          <span>Book Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </>
  );
}
