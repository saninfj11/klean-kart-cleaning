import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Users,
  Building2,
  Sparkles,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { COMPANY, ROUTES, SERVICES } from '../data/kleanKartData';

export default function LocationDetailView({ locationData }) {
  const otherLocation =
    locationData.id === 'kozhikode'
      ? { label: 'Cleaning Services in Malappuram', path: ROUTES.MALAPPURAM }
      : { label: 'Cleaning Services in Kozhikode', path: ROUTES.KOZHIKODE };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <SiteHeader />

      {/* Location Hero */}
      <section className="relative bg-[#5B46F6] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 lg:pt-8 lg:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-white/80 mb-6"
          >
            <Link href={ROUTES.HOME} className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/60" />
            <span className="text-white">Cleaning Services in {locationData.city}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 relative z-20">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full">
                <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-white">
                  {locationData.badge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] tracking-tight">
                {locationData.h1}
              </h1>

              <p className="text-base text-white/85 leading-relaxed max-w-xl">
                {locationData.subtitle}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`${ROUTES.BOOK}?location=${encodeURIComponent(locationData.city)}`}
                  className="inline-flex items-center gap-2 bg-white text-[#5B46F6] hover:bg-[#F7F8FC] font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg transition-all"
                >
                  <span>Book in {locationData.city}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 hover:bg-white/10 text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Local Desk</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-2xl lg:max-w-none lg:-mr-10 xl:-mr-16">
                <svg className="absolute w-0 h-0" aria-hidden="true">
                  <defs>
                    <clipPath id="locHeroMask" clipPathUnits="objectBoundingBox">
                      <path d="M 0.14,0 C 0.04,0.16 0,0.34 0.04,0.52 C 0.08,0.72 0.17,0.86 0.13,1 L 1,1 L 1,0 Z" />
                    </clipPath>
                  </defs>
                </svg>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:rounded-l-none lg:rounded-r-[36px] shadow-2xl lg:shadow-none">
                  <Image
                    src={locationData.image}
                    alt={locationData.h1}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover lg:[clip-path:url(#locHeroMask)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1">
        {/* Neighborhoods & Local Challenges */}
        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="bg-[#F7F8FC] rounded-3xl p-7 sm:p-9 border border-gray-100 space-y-5">
              <div className="space-y-1.5">
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                  Local Dispatch Coverage
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
                  Neighborhoods &amp; Towns We Serve in {locationData.city}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {locationData.areasServed.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1.5 bg-white text-[#111827] text-xs sm:text-sm font-semibold px-4 py-2 rounded-full border border-gray-200 shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#5B46F6]" />
                    <span>{area}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="max-w-2xl space-y-2">
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                  Local Expertise
                </span>
                <h2 className="text-3xl font-bold text-[#111827]">
                  Cleaning Challenges We Solve in {locationData.city}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {locationData.localChallenges.map((item) => (
                  <div
                    key={item.title}
                    className="bg-[#F7F8FC] rounded-3xl p-7 border border-gray-100 space-y-3"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#EEF0FF] text-[#5B46F6] flex items-center justify-center">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#111827]">{item.title}</h3>
                    <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Completed Local Projects */}
        <section className="bg-[#F7F8FC] py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2 max-w-2xl">
                <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                  Completed Local Projects
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#111827]">
                  Recent Cleaning Work Across {locationData.city}
                </h2>
                <p className="text-sm sm:text-base text-[#6B7280]">
                  Genuine local service case studies by KleanKart crews in signature navy blue
                  polos.
                </p>
              </div>
              <Link
                href={otherLocation.path}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B46F6] hover:text-[#4732E0]"
              >
                <span>Also view: {otherLocation.label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {locationData.completedProjects.map((project) => (
                <article
                  key={project.title}
                  className="bg-white rounded-3xl p-7 border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                      <span className="inline-flex items-center gap-1 bg-[#EEF0FF] text-[#5B46F6] px-3 py-1 rounded-full">
                        <MapPin className="w-3.5 h-3.5" />
                        {project.locality}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#6B7280]">
                        <Users className="w-3.5 h-3.5 text-[#5B46F6]" />
                        {project.crewAndTime}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#111827]">{project.title}</h3>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6B7280]">
                      <Building2 className="w-3.5 h-3.5 text-[#5B46F6]" />
                      <span>{project.propertyType}</span>
                    </div>

                    <p className="text-sm text-[#374151] leading-relaxed">{project.scope}</p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-start gap-2 text-sm font-semibold text-[#111827]">
                    <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                    <span>Result: {project.outcome}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Services in This District */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#111827] mb-6">
              Services Available in {locationData.city}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {SERVICES.map((s) => (
                <Link
                  key={s.id}
                  href={s.path}
                  className="bg-[#F7F8FC] hover:bg-white rounded-2xl p-5 border border-transparent hover:border-[#5B46F6]/30 hover:shadow-md transition-all space-y-1.5"
                >
                  <div className="text-xs font-bold text-[#5B46F6]">From {s.startingPrice}</div>
                  <div className="text-base font-bold text-[#111827]">{s.navTitle}</div>
                  <div className="text-xs text-[#6B7280]">{s.duration}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        ctaTitle={`Book Your ${locationData.city} Cleaning Slot Today`}
        ctaHref={`${ROUTES.BOOK}?location=${encodeURIComponent(locationData.city)}`}
      />
    </div>
  );
}
