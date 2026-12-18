import React from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import {
  HomeHero,
  HomeAbout,
  HomeServicesCarousel,
  HomePricing,
  HomeTestimonials,
  HomeProcess,
  HomeCrewsAndLocations,
  HomeFaq,
  HomeProjectsShowcase,
} from '../components/HomeSections';
import { PAGE_SEO, ROUTES } from '../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.HOME].title,
  description: PAGE_SEO[ROUTES.HOME].description,
  alternates: { canonical: ROUTES.HOME },
};

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111827]">
      <SiteHeader />
      <main className="flex-1">
        <HomeHero />
        <HomeAbout />
        <HomeServicesCarousel />
        <HomePricing />
        <HomeTestimonials />
        <HomeProcess />
        <HomeCrewsAndLocations />
        <HomeFaq />
        <HomeProjectsShowcase />
      </main>
      <SiteFooter />
    </div>
  );
}
