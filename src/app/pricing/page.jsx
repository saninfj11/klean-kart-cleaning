import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import SiteHeader from '../../components/SiteHeader';
import SiteFooter from '../../components/SiteFooter';
import PricingCalculatorClient from '../../components/PricingCalculatorClient';
import {
  PAGE_SEO,
  PRICING_PACKAGES,
  ROUTES,
  SPECIALIST_RATES,
} from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.PRICING].title,
  description: PAGE_SEO[ROUTES.PRICING].description,
  alternates: { canonical: ROUTES.PRICING },
};

export default function PricingPage() {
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
            <span className="text-white">Pricing</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold">
            Transparent Home &amp; Deep Cleaning Pricing in Kerala
          </h1>
          <p className="text-sm sm:text-base text-white/85 max-w-2xl">
            Upfront ₹ pricing across Kozhikode (Calicut) and Malappuram. Equipment, non-acid
            eco-safe chemicals, and uniformed navy-polo crew included.
          </p>
        </div>
      </section>

      <main className="flex-1 bg-[#F7F8FC] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {PRICING_PACKAGES.map((plan) => (
              <div
                key={plan.id}
                className={`bg-white rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                  plan.popular
                    ? 'border-[#5B46F6] shadow-[0_20px_50px_rgba(91,70,246,0.12)] relative md:-translate-y-2'
                    : 'border-gray-100 shadow-sm hover:shadow-xl'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#5B46F6] text-white text-[11px] font-bold uppercase tracking-[0.1em] px-4 py-1 rounded-full shadow-md">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="space-y-2 pb-6 border-b border-gray-100">
                    <h2 className="text-xl font-bold text-[#111827]">{plan.name}</h2>
                    <p className="text-sm text-[#6B7280] leading-relaxed min-h-[42px]">
                      {plan.target}
                    </p>
                  </div>

                  <ul className="space-y-3.5 py-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#374151]">
                        <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#5B46F6] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-100 space-y-5">
                  <div>
                    <span className="text-4xl font-extrabold text-[#111827] tracking-tight block">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-[#6B7280]">{plan.unit}</span>
                  </div>

                  <Link
                    href={`${ROUTES.BOOK}?service=${encodeURIComponent(plan.name)}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-sm transition-all"
                  >
                    <span>Choose {plan.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white rounded-3xl p-7 sm:p-8 border border-gray-100 shadow-sm space-y-5">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                  Single-Space Deep Cleaning
                </span>
                <h2 className="text-2xl font-bold text-[#111827]">
                  Bathroom, Kitchen &amp; Add-On Rates
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {SPECIALIST_RATES.map((row) => (
                  <div key={row.service} className="py-4 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#111827]">{row.service}</div>
                      <div className="text-xs text-[#6B7280]">{row.note}</div>
                    </div>
                    <div className="text-sm sm:text-base font-display font-bold text-[#5B46F6] shrink-0">
                      {row.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <PricingCalculatorClient />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
