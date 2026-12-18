import React from 'react';
import ServiceDetailView from '../../components/ServiceDetailView';
import { PAGE_SEO, ROUTES, SERVICES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.NRI_HOME_CLEANING].title,
  description: PAGE_SEO[ROUTES.NRI_HOME_CLEANING].description,
  alternates: { canonical: ROUTES.NRI_HOME_CLEANING },
};

export default function NriHomeCleaningPage() {
  const service = SERVICES.find((s) => s.path === ROUTES.NRI_HOME_CLEANING);
  return <ServiceDetailView service={service} />;
}
