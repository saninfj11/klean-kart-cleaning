'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  ShieldCheck,
  CheckCircle2,
  Check,
  Sparkles,
  Home,
  Droplets,
  KeyRound,
  PlaneLanding,
  Quote,
  Play,
  ChevronDown,
  MapPin,
  X,
  MessageCircle,
} from 'lucide-react';
import {
  COMPANY,
  CREW_HIGHLIGHTS,
  FEATURED_PROJECTS,
  GLOBAL_FAQS,
  PRICING_PACKAGES,
  PROCESS_STEPS,
  ROUTES,
  SERVICES,
  TESTIMONIALS,
} from '../data/kleanKartData';

const ICON_MAP = {
  Home,
  Droplets,
  Sparkles,
  KeyRound,
  PlaneLanding,
};

export function HomeHero() {
  return (
    <section className="relative bg-[#5B46F6] text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-10 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 relative z-20 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.12em] text-white">
                {COMPANY.tagline} • Kozhikode &amp; Malappuram
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[52px] font-bold leading-[1.12] tracking-tight text-white">
              House &amp; Deep Cleaning Services in Kozhikode and Malappuram
            </h1>

            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Reliable home, bathroom, kitchen, move-in, and NRI home cleaning across Calicut,
              Kondotty, and Kottakkal—delivered by trained crews in navy blue KleanKart polos.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href={ROUTES.BOOK}
                className="inline-flex items-center gap-2.5 bg-white text-[#5B46F6] hover:bg-[#F7F8FC] font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <span>Book a Cleaning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-white/95 hover:text-white font-semibold text-sm sm:text-base px-4 py-3 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
              >
                <span>Explore Services</span>
              </a>
            </div>

            {/* Bottom Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center gap-6 sm:gap-8 border-t border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-white">Navy-Polo Verified Crew</div>
                  <div className="text-xs text-white/75">Non-Acid Eco-Safe Solutions</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="leading-tight">
                  <div className="flex items-center gap-1 mb-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="ml-1.5 text-sm font-bold text-white">4.9/5</span>
                  </div>
                  <div className="text-xs text-white/75">Trusted Across Kerala &amp; NRI Homes</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Image with Organic Curved Mask */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-2xl lg:max-w-none lg:-mr-10 xl:-mr-16">
              <div className="relative rounded-3xl lg:rounded-none overflow-hidden shadow-2xl lg:shadow-none">
                <svg className="absolute w-0 h-0" aria-hidden="true">
                  <defs>
                    <clipPath id="heroOrganicMask" clipPathUnits="objectBoundingBox">
                      <path d="M 0.14,0 C 0.04,0.16 0,0.34 0.04,0.52 C 0.08,0.72 0.17,0.86 0.13,1 L 1,1 L 1,0 Z" />
                    </clipPath>
                  </defs>
                </svg>

                <div
                  className="hidden lg:block absolute -inset-y-3 -left-4 right-2 bg-white/20 rounded-r-[40px] pointer-events-none"
                  style={{ clipPath: 'url(#heroOrganicMask)' }}
                />

                <div className="relative aspect-[4/3] lg:aspect-[16/13] w-full overflow-hidden rounded-3xl lg:rounded-l-none lg:rounded-r-[36px]">
                  <Image
                    src="/images/hero-kerala-team.jpg"
                    alt="KleanKart Cleaning Services specialists in navy blue polo uniforms inside a bright Kerala home"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-center lg:[clip-path:url(#heroOrganicMask)]"
                  />
                  <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#5B46F6]/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeAbout() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Staggered 2-Photo Collage + Rotating Stamp */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 items-start relative max-w-xl mx-auto">
              <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] bg-[#F7F8FC] relative">
                <Image
                  src="/images/service-house-cleaning.jpg"
                  alt="Spotless Kerala villa living room cleaned by KleanKart"
                  fill
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] mt-10 sm:mt-16 bg-[#F7F8FC] relative">
                <Image
                  src="/images/nri-villa-kerala.jpg"
                  alt="Modern two-story Kerala NRI villa ready for Gulf return"
                  fill
                  sizes="(max-width: 1024px) 45vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Overlapping Circular Rotating Quality Stamp */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white shadow-[0_12px_32px_rgba(19,21,34,0.16)] border border-gray-100 flex items-center justify-center relative">
                  <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow p-1.5">
                    <defs>
                      <path
                        id="badgeCircle"
                        d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                      />
                    </defs>
                    <text className="fill-[#111827] text-[9px] font-bold uppercase tracking-[0.19em]">
                      <textPath href="#badgeCircle">
                        KLEANKART • CLEAN HOMES • HAPPY LIVES •
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-[#5B46F6] text-white flex items-center justify-center font-extrabold text-sm shadow-md">
                      KK
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
              About KleanKart
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
              At KleanKart, we deliver modern, reliable home cleaning across Kozhikode and Malappuram.
            </h2>

            <p className="text-[#6B7280] text-base leading-relaxed">
              From high-rise apartment cleaning services in Calicut to spacious villa cleaning
              services in Kerala, our uniformed crews arrive in signature navy blue polos with the
              embroidered K-sparkle mark—equipped with commercial HEPA vacuums and surface-safe
              solutions.
            </p>

            <p className="text-[#6B7280] text-base leading-relaxed">
              Need house cleaning before Gulf return? We coordinate keys directly with your
              caretaker in Kondotty, Kottakkal, Malappuram, or Kozhikode and send live WhatsApp
              video walkthroughs of every room.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                'Uniformed, ID-verified local crew',
                'Non-acid bathroom & granite care',
                'Upfront ₹ packages, zero hidden fees',
                'NRI WhatsApp photo & video proof',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-sm font-semibold text-[#111827]">
                  <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={ROUTES.NRI_HOME_CLEANING}
                className="inline-flex items-center gap-2.5 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all"
              >
                <span>Explore NRI Home Cleaning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={ROUTES.KOZHIKODE}
                className="inline-flex items-center gap-2 border border-gray-200 hover:border-[#5B46F6] text-[#111827] font-semibold text-sm sm:text-base px-6 py-3.5 rounded-full transition-colors"
              >
                <span>See Local Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeServicesCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SERVICES.length) % SERVICES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SERVICES.length);
  };

  return (
    <section id="services" className="bg-white pb-20 lg:pb-28 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
              Deep Cleaning Tailored to Every Kerala Home
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous service"
              className="w-11 h-11 rounded-full bg-[#5B46F6] hover:bg-[#4732E0] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next service"
              className="w-11 h-11 rounded-full bg-white hover:bg-[#F7F8FC] text-[#111827] border border-gray-200 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Desktop Interactive Expanding Horizontal Cards */}
        <div className="hidden lg:flex items-stretch gap-4 h-[390px]">
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            const Icon = ICON_MAP[service.iconName] || Sparkles;

            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`group rounded-3xl transition-all duration-500 ease-out overflow-hidden cursor-pointer border ${
                  isActive
                    ? 'flex-[2.4] bg-white border-[#5B46F6]/20 shadow-[0_20px_50px_rgba(91,70,246,0.12)] p-6'
                    : 'flex-1 bg-[#F7F8FC] hover:bg-[#EEF0FF]/70 border-transparent p-5'
                }`}
              >
                <div className="h-full flex gap-5">
                  <div className="flex flex-col justify-between flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                          isActive
                            ? 'bg-[#5B46F6] text-white shadow-md'
                            : 'bg-[#131522] text-white group-hover:bg-[#5B46F6]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      {isActive && (
                        <span className="text-xs font-bold bg-[#EEF0FF] text-[#5B46F6] px-3 py-1 rounded-full">
                          From {service.startingPrice}
                        </span>
                      )}
                    </div>

                    <div className="space-y-3 mt-6">
                      <h3 className="text-lg xl:text-xl font-bold text-[#111827] leading-snug">
                        {service.navTitle}
                      </h3>
                      <p className="text-sm text-[#6B7280] leading-relaxed line-clamp-4">
                        {service.shortDesc}
                      </p>
                      <Link
                        href={service.path}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B46F6] hover:text-[#4732E0] pt-1"
                      >
                        <span>View Scope</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {isActive && (
                    <div className="w-[45%] shrink-0 rounded-2xl overflow-hidden bg-[#F7F8FC] relative">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="280px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Mobile Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIndex;
            const Icon = ICON_MAP[service.iconName] || Sparkles;

            return (
              <div
                key={service.id}
                onClick={() => setActiveIndex(idx)}
                className={`rounded-3xl p-5 transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-white border-[#5B46F6]/30 shadow-xl sm:col-span-2'
                    : 'bg-[#F7F8FC] border-transparent'
                }`}
              >
                <div className={`flex flex-col ${isActive ? 'sm:flex-row' : ''} gap-5`}>
                  <div className="flex-1 flex flex-col justify-between space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`w-11 h-11 rounded-full flex items-center justify-center ${
                          isActive ? 'bg-[#5B46F6] text-white' : 'bg-[#131522] text-white'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-[#5B46F6] bg-[#EEF0FF] px-3 py-1 rounded-full">
                        From {service.startingPrice}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-[#111827]">{service.navTitle}</h3>
                      <p className="text-sm text-[#6B7280] leading-relaxed">{service.shortDesc}</p>
                      <Link
                        href={service.path}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B46F6] pt-1"
                      >
                        <span>View Scope</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {isActive && (
                    <div className="sm:w-56 h-52 sm:h-auto rounded-2xl overflow-hidden shrink-0 relative">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-[#6B7280]">
            Want an exact rupee estimate for your flat or villa?{' '}
            <Link href={ROUTES.PRICING} className="font-bold text-[#5B46F6] hover:underline">
              Try our instant pricing calculator
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomePricing() {
  return (
    <section id="pricing" className="bg-[#F7F8FC] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
            Pricing Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
            Affordable Kerala Cleaning Packages
          </h2>
          <p className="text-[#6B7280] text-base">
            Transparent ₹ pricing with HEPA equipment and eco-safe solutions included—no surprise
            surcharges at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PRICING_PACKAGES.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                plan.popular
                  ? 'border-[#5B46F6] shadow-[0_20px_50px_rgba(91,70,246,0.12)] relative md:-translate-y-2'
                  : 'border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#5B46F6] text-white text-[11px] font-bold uppercase tracking-[0.1em] px-4 py-1 rounded-full shadow-md">
                  Most Popular
                </span>
              )}

              <div>
                <div className="space-y-2 pb-6 border-b border-gray-100">
                  <h3 className="text-xl font-bold text-[#111827]">{plan.name}</h3>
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
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-semibold text-sm py-3.5 px-6 rounded-full shadow-sm hover:shadow-md transition-all"
                >
                  <span>Choose This Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeTestimonials() {
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleItems = [0, 1, 2].map(
    (offset) => TESTIMONIALS[(activeSlide + offset) % TESTIMONIALS.length]
  );

  return (
    <section className="bg-[#131522] text-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#8B7BFF]">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-white">
            Trusted by Families Across Kozhikode, Malappuram &amp; the Gulf
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="bg-[#1C1F30] rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-white/5 hover:border-[#5B46F6]/40 transition-all duration-300"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-white/60 inline-flex items-center gap-1.5">
                    <Quote className="w-3.5 h-3.5 text-[#8B7BFF]" />
                    {item.tag}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-6 mt-6 border-t border-white/10">
                <div
                  className={`w-11 h-11 rounded-full ${item.avatarColor} text-white font-bold text-sm flex items-center justify-center ring-2 ring-white/15 shrink-0`}
                  aria-hidden="true"
                >
                  {item.initials}
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-bold text-white">{item.name}</div>
                  <div className="text-xs text-white/60">{item.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() =>
              setActiveSlide((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
            }
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full bg-[#1C1F30] hover:bg-[#5B46F6] text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === activeSlide ? 'w-7 bg-[#5B46F6]' : 'w-2 bg-white/25 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setActiveSlide((prev) => (prev + 1) % TESTIMONIALS.length)}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-full bg-[#1C1F30] hover:bg-[#5B46F6] text-white border border-white/10 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function HomeProcess() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
              How It Works
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
              How KleanKart Leaves Your Kerala Home Spotless
            </h2>

            <p className="text-[#6B7280] text-base leading-relaxed">
              Every KleanKart booking follows a clear four-step checklist—built for occupied
              homes, move-in flats, and locked NRI residences returning via Karipur.
            </p>

            <div className="pt-1">
              <Link
                href={ROUTES.BOOK}
                className="inline-flex items-center gap-2.5 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-semibold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all"
              >
                <span>Book Your Cleaning</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="group bg-[#F7F8FC] hover:bg-white rounded-2xl p-6 sm:p-7 border border-transparent hover:border-[#5B46F6]/20 hover:shadow-[0_12px_36px_rgba(91,70,246,0.08)] transition-all duration-300 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-[#EEF0FF] group-hover:bg-[#5B46F6] text-[#5B46F6] group-hover:text-white font-extrabold text-base flex items-center justify-center shrink-0 transition-colors">
                  {step.num}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-[#111827]">{step.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeCrewsAndLocations() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCrews = [0, 1, 2].map(
    (offset) => CREW_HIGHLIGHTS[(startIndex + offset) % CREW_HIGHLIGHTS.length]
  );

  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-3">
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
              Local Teams &amp; Hubs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
              Uniformed KleanKart Teams Across Kozhikode &amp; Malappuram
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              type="button"
              onClick={() =>
                setStartIndex(
                  (prev) => (prev - 1 + CREW_HIGHLIGHTS.length) % CREW_HIGHLIGHTS.length
                )
              }
              aria-label="Previous team hub"
              className="w-11 h-11 rounded-full bg-[#5B46F6] hover:bg-[#4732E0] text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setStartIndex((prev) => (prev + 1) % CREW_HIGHLIGHTS.length)}
              aria-label="Next team hub"
              className="w-11 h-11 rounded-full bg-white hover:bg-gray-50 text-[#111827] border border-gray-200 flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleCrews.map((crew, idx) => (
            <Link key={`${crew.id}-${idx}`} href={crew.href} className="group block">
              <div className="relative rounded-3xl overflow-hidden bg-white shadow-sm group-hover:shadow-xl transition-all duration-300 aspect-[3/4]">
                <Image
                  src={crew.image}
                  alt={crew.name}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute right-4 top-4 flex flex-col gap-2">
                  <span className="w-9 h-9 rounded-full bg-white/95 text-[#5B46F6] shadow-md flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </span>
                </div>

                <div className="absolute inset-x-4 bottom-4 bg-white/95 backdrop-blur-sm rounded-2xl p-3.5 shadow-lg opacity-95 sm:opacity-0 sm:group-hover:opacity-100 translate-y-0 sm:translate-y-2 sm:group-hover:translate-y-0 transition-all duration-300">
                  <p className="text-xs text-[#374151] leading-relaxed text-center">{crew.bio}</p>
                </div>
              </div>

              <div className="text-center mt-4 space-y-0.5">
                <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#5B46F6] transition-colors">
                  {crew.name}
                </h3>
                <p className="text-sm font-medium text-[#6B7280]">{crew.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeFaq() {
  const [openIdx, setOpenIdx] = useState(1);
  const [previewOpen, setPreviewOpen] = useState(false);

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
            Everything You Need to Know Before Booking
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div
              onClick={() => setPreviewOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewOpen(true);
                }
              }}
              className="group relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3] cursor-pointer bg-[#F7F8FC]"
            >
              <Image
                src="/images/service-kitchen-cleaning.jpg"
                alt="KleanKart kitchen and full-home deep cleaning inspection"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[#131522]/20 group-hover:bg-[#131522]/30 transition-colors" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex items-center justify-center">
                  <span className="absolute w-20 h-20 rounded-full bg-[#5B46F6] animate-pulse-ring" />
                  <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#5B46F6] group-hover:bg-[#4732E0] text-white shadow-2xl flex items-center justify-center transition-transform group-hover:scale-110">
                    <Play className="w-7 h-7 fill-white ml-1" />
                  </span>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-lg inline-flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#5B46F6]" />
                <span className="text-xs sm:text-sm font-bold text-[#111827]">
                  See Our KleanKart 4-Step Checklist Walkthrough
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-3.5">
            {GLOBAL_FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={item.q}
                  className={`rounded-2xl transition-all duration-300 border ${
                    isOpen
                      ? 'bg-[#5B46F6] text-white border-[#5B46F6] shadow-[0_14px_34px_rgba(91,70,246,0.24)]'
                      : 'bg-white text-[#111827] border-gray-200 hover:border-[#5B46F6]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-bold text-[15px] sm:text-base leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-white' : 'text-[#6B7280]'
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-white/90">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Checklist Walkthrough Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131522]/80 backdrop-blur-sm"
          onClick={() => setPreviewOpen(false)}
        >
          <div
            className="bg-[#1C1F30] text-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              aria-label="Close walkthrough"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative aspect-video">
              <Image
                src="/images/hero-kerala-team.jpg"
                alt="KleanKart uniformed cleaning team"
                fill
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131522] via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 space-y-2">
                <span className="inline-block bg-[#5B46F6] text-white text-xs font-bold px-3 py-1 rounded-full">
                  KleanKart Quality Standard
                </span>
                <h3 className="text-xl sm:text-2xl font-bold">
                  From Karipur NRI Villas to Calicut Flats
                </h3>
                <p className="text-sm text-white/80">
                  Step 1: Caretaker key pickup • Step 2: Ceiling, glass &amp; HEPA vacuum • Step 3:
                  Non-acid bath &amp; kitchen degrease • Step 4: Live WhatsApp video proof.
                </p>
              </div>
            </div>
            <div className="p-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white"
              >
                <MessageCircle className="w-4 h-4 text-[#8B7BFF]" />
                <span>Ask on WhatsApp ({COMPANY.phone})</span>
              </a>
              <Link
                href={ROUTES.BOOK}
                className="inline-flex items-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-semibold text-sm px-6 py-2.5 rounded-full"
              >
                <span>Schedule Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function HomeProjectsShowcase() {
  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
            Completed Local Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-[1.15] tracking-tight text-[#111827]">
            Recent Homes Cleaned in Kozhikode, Kondotty &amp; Kottakkal
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {FEATURED_PROJECTS.map((proj) => (
            <Link key={proj.id} href={proj.href} className="group flex flex-col">
              <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-gray-200 shadow-sm relative">
                <Image
                  src={proj.image}
                  alt={proj.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="relative z-10 -mt-16 mx-4 bg-white rounded-2xl p-6 shadow-[0_14px_34px_rgba(19,21,34,0.08)] group-hover:shadow-[0_20px_44px_rgba(91,70,246,0.14)] transition-all duration-300 flex-1 flex flex-col justify-between border border-gray-100">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#6B7280]">
                    <span className="bg-[#EEF0FF] text-[#5B46F6] px-3 py-1 rounded-full">
                      {proj.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {proj.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#5B46F6] transition-colors leading-snug">
                    {proj.title}
                  </h3>
                  <p className="text-xs text-[#6B7280] leading-relaxed">{proj.excerpt}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-100">
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B46F6] group-hover:gap-2.5 transition-all">
                    <span>View Location Projects</span>
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
