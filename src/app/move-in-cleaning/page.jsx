import React from 'react';
import ServiceDetailView from '../../components/ServiceDetailView';
import { PAGE_SEO, ROUTES, SERVICES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.MOVE_IN_CLEANING].title,
  description: PAGE_SEO[ROUTES.MOVE_IN_CLEANING].description,
  alternates: { canonical: ROUTES.MOVE_IN_CLEANING },
};

export default function MoveInCleaningPage() {
  const service = SERVICES.find((s) => s.path === ROUTES.MOVE_IN_CLEANING);
  return <ServiceDetailView service={service} />;
}
