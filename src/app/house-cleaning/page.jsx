import React from 'react';
import ServiceDetailView from '../../components/ServiceDetailView';
import { PAGE_SEO, ROUTES, SERVICES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.HOUSE_CLEANING].title,
  description: PAGE_SEO[ROUTES.HOUSE_CLEANING].description,
  alternates: { canonical: ROUTES.HOUSE_CLEANING },
};

export default function HouseCleaningPage() {
  const service = SERVICES.find((s) => s.path === ROUTES.HOUSE_CLEANING);
  return <ServiceDetailView service={service} />;
}
