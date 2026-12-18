import React from 'react';
import { Poppins, Manrope } from 'next/font/google';
import './globals.css';
import { COMPANY } from '../data/kleanKartData';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: 'KleanKart Cleaning Services | House Cleaning in Kozhikode & Malappuram',
    template: '%s',
  },
  description:
    'KleanKart Cleaning Services — Clean Homes. Happy Lives. Trusted house cleaning, bathroom, kitchen, move-in, and NRI home cleaning services in Kozhikode (Calicut) and Malappuram.',
  icons: {
    icon: '/images/kleankart-logo.png',
    apple: '/images/kleankart-logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: COMPANY.fullName,
    title: 'KleanKart Cleaning Services | House Cleaning in Kozhikode & Malappuram',
    description:
      'Clean Homes. Happy Lives. Professional deep cleaning services in Calicut, Kozhikode, Malappuram, Kondotty, and Kottakkal.',
    images: [{ url: '/images/hero-kerala-team.jpg', width: 1440, height: 1080 }],
  },
};

export const viewport = {
  themeColor: '#5B46F6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: COMPANY.fullName,
    slogan: COMPANY.tagline,
    url: COMPANY.domain,
    logo: `${COMPANY.domain}/images/kleankart-logo.png`,
    image: `${COMPANY.domain}/images/hero-kerala-team.jpg`,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    priceRange: '₹499 - ₹9,999',
    areaServed: [
      { '@type': 'City', name: 'Kozhikode' },
      { '@type': 'City', name: 'Calicut' },
      { '@type': 'City', name: 'Malappuram' },
      { '@type': 'City', name: 'Kondotty' },
      { '@type': 'City', name: 'Kottakkal' },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Thondayad Bypass',
      addressLocality: 'Kozhikode',
      addressRegion: 'KL',
      postalCode: '673014',
      addressCountry: 'IN',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:30',
        closes: '19:00',
      },
    ],
  };

  return (
    <html lang="en" className={`${poppins.variable} ${manrope.variable} scroll-smooth`}>
      <body className="bg-white text-[#111827] antialiased selection:bg-[#5B46F6] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
