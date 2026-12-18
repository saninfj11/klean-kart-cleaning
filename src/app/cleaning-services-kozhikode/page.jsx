import React from 'react';
import LocationDetailView from '../../components/LocationDetailView';
import { LOCATIONS, PAGE_SEO, ROUTES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.KOZHIKODE].title,
  description: PAGE_SEO[ROUTES.KOZHIKODE].description,
  alternates: { canonical: ROUTES.KOZHIKODE },
};

export default function KozhikodePage() {
  return <LocationDetailView locationData={LOCATIONS.kozhikode} />;
}
