import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
  MessageCircle,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { COMPANY, PROCESS_STEPS, ROUTES, SERVICES } from '../data/kleanKartData';

export default function ServiceDetailView({ service }) {
  const otherServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <SiteHeader />

      {/* Service Hero matching reference-site violet palette */}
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
            <span className="text-white">{service.navTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 space-y-5 relative z-20">
              <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.1em] text-white">
                  {service.heroBadge}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.15] tracking-tight">
                {service.h1}
              </h1>

              <p className="text-base text-white/85 leading-relaxed max-w-xl">
                {service.intro}
              </p>

              <div className="grid grid-cols-3 gap-3 pt-1 max-w-lg">
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 border border-white/15">
                  <div className="text-[11px] text-white/75 font-medium">Starting At</div>
                  <div className="text-lg font-display font-bold text-white">
                    {service.startingPrice}
                  </div>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 border border-white/15">
                  <div className="text-[11px] text-white/75 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Duration
                  </div>
                  <div className="text-sm font-bold">{service.duration}</div>
                </div>
                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 border border-white/15">
                  <div className="text-[11px] text-white/75 font-medium flex items-center gap-1">
                    <Users className="w-3 h-3" /> Crew
                  </div>
                  <div className="text-sm font-bold">{service.teamSize}</div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={`${ROUTES.BOOK}?service=${encodeURIComponent(service.navTitle)}`}
                  className="inline-flex items-center gap-2 bg-white text-[#5B46F6] hover:bg-[#F7F8FC] font-bold text-sm sm:text-base px-7 py-3.5 rounded-full shadow-lg transition-all"
                >
                  <span>Book {service.navTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-white/35 hover:bg-white/10 text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Estimate</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-2xl lg:max-w-none lg:-mr-10 xl:-mr-16">
                <svg className="absolute w-0 h-0" aria-hidden="true">
                  <defs>
                    <clipPath id="serviceHeroMask" clipPathUnits="objectBoundingBox">
                      <path d="M 0.14,0 C 0.04,0.16 0,0.34 0.04,0.52 C 0.08,0.72 0.17,0.86 0.13,1 L 1,1 L 1,0 Z" />
                    </clipPath>
                  </defs>
                </svg>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl lg:rounded-l-none lg:rounded-r-[36px] shadow-2xl lg:shadow-none">
                  <Image
                    src={service.image}
                    alt={service.h1}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover lg:[clip-path:url(#serviceHeroMask)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Checklist Scope Section */}
      <main className="flex-1">
        <section className="bg-white py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-2.5 mb-12">
              <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#5B46F6]">
                Detailed Scope of Work
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#111827]">
                What&apos;s Included in {service.navTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#6B7280]">
                {service.priceUnit} • Performed by KleanKart crews wearing signature navy blue
                polos.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.includedChecklist.map((group) => (
                <div
                  key={group.area}
                  className="bg-[#F7F8FC] rounded-3xl p-7 border border-gray-100 space-y-4"
                >
                  <h3 className="text-lg font-bold text-[#111827]">{group.area}</h3>
                  <ul className="space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#374151]">
                        <CheckCircle2 className="w-4 h-4 text-[#5B46F6] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="bg-[#131522] text-white rounded-3xl p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B7BFF]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>KleanKart Care Standard</span>
                </div>
                <h3 className="text-lg font-bold">Surface Safety &amp; Local Reliability</h3>
                <ul className="space-y-3">
                  {service.careNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5 text-sm text-white/85">
                      <CheckCircle2 className="w-4 h-4 text-[#8B7BFF] shrink-0 mt-0.5" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                  <Link
                    href={ROUTES.KOZHIKODE}
                    className="inline-flex items-center gap-1 text-xs font-semibold bg-[#1C1F30] hover:bg-[#5B46F6] px-3.5 py-2 rounded-full transition-colors"
                  >
                    <MapPin className="w-3 h-3 text-[#8B7BFF]" />
                    <span>Kozhikode Coverage</span>
                  </Link>
                  <Link
                    href={ROUTES.MALAPPURAM}
                    className="inline-flex items-center gap-1 text-xs font-semibold bg-[#1C1F30] hover:bg-[#5B46F6] px-3.5 py-2 rounded-full transition-colors"
                  >
                    <MapPin className="w-3 h-3 text-[#8B7BFF]" />
                    <span>Malappuram Coverage</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="bg-[#F7F8FC] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-3"
                >
                  <span className="inline-flex w-11 h-11 rounded-xl bg-[#EEF0FF] text-[#5B46F6] font-extrabold text-sm items-center justify-center">
                    {step.num}
                  </span>
                  <h3 className="text-base font-bold text-[#111827]">{step.title}</h3>
                  <p className="text-sm text-[#6B7280] leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#111827] mb-6">
              Explore Other KleanKart Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {otherServices.map((s) => (
                <Link
                  key={s.id}
                  href={s.path}
                  className="group bg-[#F7F8FC] hover:bg-white rounded-2xl p-5 border border-transparent hover:border-[#5B46F6]/30 hover:shadow-lg transition-all space-y-2"
                >
                  <span className="inline-block text-xs font-bold text-[#5B46F6] bg-[#EEF0FF] px-3 py-1 rounded-full">
                    From {s.startingPrice}
                  </span>
                  <div className="text-base font-bold text-[#111827] group-hover:text-[#5B46F6] transition-colors">
                    {s.navTitle}
                  </div>
                  <p className="text-xs text-[#6B7280] line-clamp-2">{s.shortDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        ctaTitle={`Need ${service.navTitle} in Kozhikode or Malappuram?`}
        ctaHref={`${ROUTES.BOOK}?service=${encodeURIComponent(service.navTitle)}`}
      />
    </div>
  );
}
