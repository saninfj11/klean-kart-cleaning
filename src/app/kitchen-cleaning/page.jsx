import React from 'react';
import ServiceDetailView from '../../components/ServiceDetailView';
import { PAGE_SEO, ROUTES, SERVICES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.KITCHEN_CLEANING].title,
  description: PAGE_SEO[ROUTES.KITCHEN_CLEANING].description,
  alternates: { canonical: ROUTES.KITCHEN_CLEANING },
};

export default function KitchenCleaningPage() {
  const service = SERVICES.find((s) => s.path === ROUTES.KITCHEN_CLEANING);
  return <ServiceDetailView service={service} />;
}
