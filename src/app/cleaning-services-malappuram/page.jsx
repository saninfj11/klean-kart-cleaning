import React from 'react';
import LocationDetailView from '../../components/LocationDetailView';
import { LOCATIONS, PAGE_SEO, ROUTES } from '../../data/kleanKartData';

export const metadata = {
  title: PAGE_SEO[ROUTES.MALAPPURAM].title,
  description: PAGE_SEO[ROUTES.MALAPPURAM].description,
  alternates: { canonical: ROUTES.MALAPPURAM },
};

export default function MalappuramPage() {
  return <LocationDetailView locationData={LOCATIONS.malappuram} />;
}
