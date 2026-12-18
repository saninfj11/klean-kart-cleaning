import React from 'react';
import ServiceDetailView from '../../components/ServiceDetailView';
import { PAGE_SEO, ROUTES, SERVICES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.BATHROOM_CLEANING].title,
  description: PAGE_SEO[ROUTES.BATHROOM_CLEANING].description,
  alternates: { canonical: ROUTES.BATHROOM_CLEANING },
};

export default function BathroomCleaningPage() {
  const service = SERVICES.find((s) => s.path === ROUTES.BATHROOM_CLEANING);
  return <ServiceDetailView service={service} />;
}
