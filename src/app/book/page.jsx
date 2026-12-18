import React, { Suspense } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import BookingFormClient from '../../components/BookingFormClient';
import { PAGE_SEO, ROUTES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.BOOK].title,
  description: PAGE_SEO[ROUTES.BOOK].description,
  alternates: { canonical: ROUTES.BOOK },
};

export default function BookPage() {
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
            <span className="text-white">Book a Cleaning</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">Book a Cleaning With KleanKart</h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Fast mobile booking for Kozhikode (Calicut) and Malappuram (including Kondotty &amp;
            Kottakkal). Instant confirmation via phone or WhatsApp.
          </p>
        </div>
      </section>

      <main className="flex-1 bg-[#F7F8FC] py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="bg-white rounded-3xl p-8 text-center text-sm text-[#6B7280]">
                Loading booking form...
              </div>
            }
          >
            <BookingFormClient />
          </Suspense>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
