import React from 'react';
import Link from 'next/link';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import ContactFormClient from '../../components/ContactFormClient';
import { COMPANY, PAGE_SEO, ROUTES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.CONTACT].title,
  description: PAGE_SEO[ROUTES.CONTACT].description,
  alternates: { canonical: ROUTES.CONTACT },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <SiteHeader />

      <section className="bg-[#5B46F6] text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-semibold text-white/80"
          >
            <Link href={ROUTES.HOME} className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/60" />
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">Contact KleanKart Cleaning Services</h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Reach our Kozhikode or Malappuram dispatch desks directly by phone, WhatsApp, or quick
            message.
          </p>
        </div>
      </section>

      <main className="flex-1 bg-[#F7F8FC] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#111827]">Direct Support</h2>
              <div className="space-y-3 text-sm">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F7F8FC] hover:bg-[#EEF0FF] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#5B46F6] shrink-0" />
                  <div>
                    <div className="text-xs text-[#6B7280]">Call Dispatch</div>
                    <div className="font-bold text-[#111827]">{COMPANY.phone}</div>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100/70 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <div className="text-xs text-emerald-700">WhatsApp (India &amp; Gulf NRIs)</div>
                    <div className="font-bold text-[#111827]">Chat on WhatsApp Now</div>
                  </div>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F7F8FC] hover:bg-[#EEF0FF] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#5B46F6] shrink-0" />
                  <div>
                    <div className="text-xs text-[#6B7280]">Email</div>
                    <div className="font-bold text-[#111827]">{COMPANY.email}</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-[#111827]">Local Hubs &amp; Hours</h2>
              <div className="space-y-3 text-sm text-[#374151]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#5B46F6] shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-[#111827]">Kozhikode Hub</div>
                    <div className="text-xs text-[#6B7280]">{COMPANY.kozhikodeHub}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#5B46F6] shrink-0 mt-1" />
                  <div>
                    <div className="font-bold text-[#111827]">Malappuram Route Hub</div>
                    <div className="text-xs text-[#6B7280]">{COMPANY.malappuramHub}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 pt-3 border-t border-gray-100">
                  <Clock className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-[#6B7280]">{COMPANY.hours}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-gray-100 shadow-sm">
            <ContactFormClient />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
