export const COMPANY = {
  brandName: 'KleanKart',
  fullName: 'KleanKart Cleaning Services',
  tagline: 'Clean Homes. Happy Lives.',
  domain: 'https://kleankart.in',
  phone: '+91 98470 41250',
  phoneHref: 'tel:+919847041250',
  whatsappNumber: '919847041250',
  whatsappHref:
    'https://wa.me/919847041250?text=Hi%20KleanKart%2C%20I%20would%20like%20to%20book%20a%20cleaning%20service.',
  email: 'care@kleankart.in',
  emailHref: 'mailto:care@kleankart.in',
  hours: 'Mon – Sat: 7:30 AM – 7:00 PM | Sun: Pre-booked NRI & Move-in Slots',
  kozhikodeHub: '2nd Floor, Hilite Business Park Annex, Thondayad Bypass, Kozhikode, Kerala 673014',
  malappuramHub: 'Near Calicut Airport Road, Down Hill – Kondotty Corridor, Malappuram, Kerala 676519',
  uniformDesc: 'Navy blue polo shirt with embroidered KleanKart K-sparkle chest logo',
};

export const ROUTES = {
  HOME: '/',
  HOUSE_CLEANING: '/house-cleaning',
  BATHROOM_CLEANING: '/bathroom-cleaning',
  KITCHEN_CLEANING: '/kitchen-cleaning',
  MOVE_IN_CLEANING: '/move-in-cleaning',
  NRI_HOME_CLEANING: '/nri-home-cleaning',
  KOZHIKODE: '/cleaning-services-kozhikode',
  MALAPPURAM: '/cleaning-services-malappuram',
  PRICING: '/pricing',
  BOOK: '/book',
  CONTACT: '/contact',
};

export const ALL_PAGES = [
  { label: 'Home', path: ROUTES.HOME, group: 'main' },
  { label: 'House Cleaning', path: ROUTES.HOUSE_CLEANING, group: 'services' },
  { label: 'Bathroom Cleaning', path: ROUTES.BATHROOM_CLEANING, group: 'services' },
  { label: 'Kitchen Cleaning', path: ROUTES.KITCHEN_CLEANING, group: 'services' },
  { label: 'Move-in Cleaning', path: ROUTES.MOVE_IN_CLEANING, group: 'services' },
  { label: 'NRI Home Cleaning', path: ROUTES.NRI_HOME_CLEANING, group: 'services' },
  { label: 'Cleaning Services in Kozhikode', path: ROUTES.KOZHIKODE, group: 'locations' },
  { label: 'Cleaning Services in Malappuram', path: ROUTES.MALAPPURAM, group: 'locations' },
  { label: 'Pricing', path: ROUTES.PRICING, group: 'main' },
  { label: 'Book a Cleaning', path: ROUTES.BOOK, group: 'main' },
  { label: 'Contact', path: ROUTES.CONTACT, group: 'main' },
];

export const PAGE_SEO = {
  [ROUTES.HOME]: {
    title: 'KleanKart Cleaning Services | House Cleaning in Kozhikode & Malappuram',
    description:
      'KleanKart Cleaning Services — Clean Homes. Happy Lives. Trusted house cleaning services in Kozhikode, deep cleaning services in Calicut, home cleaning in Malappuram, and NRI home cleaning across Kerala.',
  },
  [ROUTES.HOUSE_CLEANING]: {
    title: 'House Cleaning Services in Kozhikode & Villas in Kerala | KleanKart',
    description:
      'Complete house cleaning services in Kozhikode, villa cleaning services in Kerala, and apartment cleaning services in Calicut & Malappuram by uniformed KleanKart teams.',
  },
  [ROUTES.BATHROOM_CLEANING]: {
    title: 'Bathroom Cleaning Services in Kozhikode & Malappuram | KleanKart',
    description:
      'Professional bathroom cleaning services in Kozhikode and Malappuram. Hard-water scale removal, grout scrubbing, glass partition descaling, and steam sanitization.',
  },
  [ROUTES.KITCHEN_CLEANING]: {
    title: 'Kitchen Deep Cleaning in Calicut & Malappuram | KleanKart',
    description:
      'Oil-free, sanitized modular and traditional kitchen deep cleaning in Kozhikode, Kondotty, Kottakkal, and Malappuram. Chimney, hob, cabinet, and granite care.',
  },
  [ROUTES.MOVE_IN_CLEANING]: {
    title: 'Move-In & Apartment Cleaning Services in Calicut & Kerala | KleanKart',
    description:
      'Ready-to-live move-in and apartment cleaning services in Calicut and Malappuram. Post-paint speck removal, floor machine scrubbing, and cabinet disinfection.',
  },
  [ROUTES.NRI_HOME_CLEANING]: {
    title: 'NRI Home Cleaning Kerala | House Cleaning Before Gulf Return | KleanKart',
    description:
      'Trusted NRI home cleaning in Kerala for locked villas and apartments in Kozhikode, Kondotty, Kottakkal, and Malappuram. House cleaning before Gulf return with WhatsApp photo & video proof.',
  },
  [ROUTES.KOZHIKODE]: {
    title: 'Cleaning Services in Kozhikode | Deep Cleaning Calicut | KleanKart',
    description:
      'Top-rated house cleaning services in Kozhikode, deep cleaning services in Calicut, bathroom cleaning, and apartment cleaning in Nadakkavu, Mavoor Road, Thondayad & West Hill.',
  },
  [ROUTES.MALAPPURAM]: {
    title: 'Cleaning Services in Malappuram, Kondotty & Kottakkal | KleanKart',
    description:
      'Reliable home cleaning services in Malappuram, house cleaning services in Kondotty, and cleaning company in Kottakkal for family villas and NRI Gulf homes.',
  },
  [ROUTES.PRICING]: {
    title: 'Transparent Home & Deep Cleaning Pricing in Kerala | KleanKart',
    description:
      'Upfront pricing for 1BHK–4BHK house cleaning, bathroom descaling, kitchen degreasing, move-in cleaning, and NRI villa packages in Kozhikode and Malappuram.',
  },
  [ROUTES.BOOK]: {
    title: 'Book a Cleaning in Kozhikode or Malappuram | KleanKart',
    description:
      'Schedule your house, bathroom, kitchen, move-in, or NRI home cleaning in under 60 seconds with KleanKart Cleaning Services.',
  },
  [ROUTES.CONTACT]: {
    title: 'Contact KleanKart Cleaning Services | Kozhikode & Malappuram',
    description:
      'Call or WhatsApp KleanKart Cleaning Services in Kozhikode and Malappuram. Get a quick estimate for home, villa, or pre-return NRI cleaning.',
  },
};

export const SERVICES = [
  {
    id: 'house-cleaning',
    path: ROUTES.HOUSE_CLEANING,
    navTitle: 'House Cleaning',
    title: 'Full House & Villa Deep Cleaning',
    shortDesc:
      'Top-to-bottom cleaning for independent houses, apartments, and villas across Kozhikode and Malappuram.',
    heroBadge: 'House Cleaning Services in Kozhikode & Villa Care',
    h1: 'House Cleaning Services in Kozhikode, Calicut & Malappuram Villas',
    intro:
      'Whether it is a 2BHK flat near Mavoor Road or a multi-story courtyard villa in Kottakkal, our uniformed crew deep-cleans every room, ceiling fan, window track, and vitrified floor with zero harsh acid damage.',
    startingPrice: '₹2,499',
    priceUnit: 'onwards (1BHK+)',
    duration: '4 – 7 hours',
    teamSize: '3 – 5 uniformed staff',
    image: '/images/service-house-cleaning.jpg',
    iconName: 'Home',
    keywords: [
      'House cleaning services in Kozhikode',
      'Villa cleaning services in Kerala',
      'Apartment cleaning services in Calicut',
    ],
    includedChecklist: [
      {
        area: 'Living, Dining & Bedrooms',
        items: [
          'Ceiling cobweb removal, fan blades, AC vents & light fixture dusting',
          'Sliding window glass, grills, mosquito mesh & UPVC track vacuuming',
          'Wardrobe exteriors, lofts (accessible), study tables & woodwork wiping',
          'Dry & wet HEPA vacuuming of sofas, mattresses & curtains',
        ],
      },
      {
        area: 'Floors, Balconies & Sit-Outs',
        items: [
          'Single-disc machine scrubbing or microfiber deep mopping for vitrified/granite/wooden floors',
          'Balcony railing, floor washing & red laterite dust extraction',
          'Switchboards, door handles & main teak door polishing/wipe-down',
        ],
      },
      {
        area: 'Bathrooms & Kitchen (Included in Full Home)',
        items: [
          'Complete descaling of all attached & common bathrooms',
          'Kitchen countertop, hob, sink, backsplash & exterior cabinet degreasing',
        ],
      },
    ],
    careNotes: [
      'Safe pH-neutral stone cleaners for Italian marble, granite, and terracotta tiles',
      'Zero muriatic acid so chrome fittings and tile grout never pit or yellow',
      'Team wears shoe covers indoors and crisp navy blue KleanKart polos',
    ],
  },
  {
    id: 'bathroom-cleaning',
    path: ROUTES.BATHROOM_CLEANING,
    navTitle: 'Bathroom Cleaning',
    title: 'Bathroom Deep Cleaning & Descaling',
    shortDesc:
      'Remove stubborn hard-water stains, coastal monsoon mildew, and soap scum from tiles, glass, and chrome.',
    heroBadge: 'Bathroom Cleaning Services in Kozhikode & Malappuram',
    h1: 'Bathroom Cleaning Services in Kozhikode & Malappuram',
    intro:
      'Kerala’s coastal humidity and borewell water quickly leave white mineral scale on shower glass and black mould in tile joints. We restore spotless shine and hospital-grade hygiene without harsh acid fumes.',
    startingPrice: '₹499',
    priceUnit: 'per bathroom',
    duration: '45 – 75 mins / bath',
    teamSize: '2 specialists',
    image: '/images/service-bathroom-cleaning.jpg',
    iconName: 'Droplets',
    keywords: [
      'Bathroom cleaning services in Kozhikode',
      'Deep cleaning services in Calicut',
    ],
    includedChecklist: [
      {
        area: 'Walls, Grout & Glass Partitions',
        items: [
          'Floor-to-ceiling wall tile scrubbing & anti-fungal grout brushing',
          'Hard-water scale removal on toughened glass shower enclosures',
          'Mirror polishing, vanity cabinet wiping & exhaust fan cleaning',
        ],
      },
      {
        area: 'Sanitaryware & Chrome Fittings',
        items: [
          'WC bowl, rim, cistern & bidet deep disinfection',
          'Washbasin, bottle trap & countertop stain removal',
          'Descaling & buffing of rain showers, diverters & angle valves',
        ],
      },
    ],
    careNotes: [
      'Non-corrosive descalers safe for Jaquar, Kohler, Grohe & matte-black fixtures',
      'Odor-neutralizing disinfectant rinse leaves bathrooms genuinely fresh',
    ],
  },
  {
    id: 'kitchen-cleaning',
    path: ROUTES.KITCHEN_CLEANING,
    navTitle: 'Kitchen Cleaning',
    title: 'Modular & Traditional Kitchen Cleaning',
    shortDesc:
      'Cut through sticky coconut-oil cooking grease on chimneys, hobs, exhaust fans, cabinets, and granite counters.',
    heroBadge: 'Grease-Free Kitchen Sanitization',
    h1: 'Kitchen Deep Cleaning Services in Calicut & Malappuram',
    intro:
      'Daily Kerala cooking leaves stubborn oil film across chimney baffles, backsplash tiles, and upper cabinets. Our food-safe degreasing restores a crisp, hygienic cooking space in one visit.',
    startingPrice: '₹1,499',
    priceUnit: 'standard modular kitchen',
    duration: '2.5 – 4 hours',
    teamSize: '2 – 3 specialists',
    image: '/images/service-kitchen-cleaning.jpg',
    iconName: 'Sparkles',
    keywords: [
      'Deep cleaning services in Calicut',
      'Home cleaning services in Malappuram',
    ],
    includedChecklist: [
      {
        area: 'Chimney, Hob & Exhaust Zone',
        items: [
          'Chimney filter/baffle soaking & oil-collector tray degreasing',
          'Gas stove / glass hob burner detailing & knob degreasing',
          'Exhaust fan, wall backsplash & oil-film removal behind appliances',
        ],
      },
      {
        area: 'Cabinets, Countertops & Sink',
        items: [
          'Granite / quartz countertop deep scrubbing & sink descaling',
          'Exterior wipe-down of laminate, acrylic & marine-ply shutters',
          'Empty drawer & trolley sanitization (and full interior on move-in/empty kitchens)',
          'Window mesh, work-area utility slab & fridge exterior detailing',
        ],
      },
    ],
    careNotes: [
      'Food-safe, low-fume degreasers safe around cooking surfaces',
      'Protective covering placed over electrical outlets before spray cleaning',
    ],
  },
  {
    id: 'move-in-cleaning',
    path: ROUTES.MOVE_IN_CLEANING,
    navTitle: 'Move-in Cleaning',
    title: 'Move-In & Apartment Deep Cleaning',
    shortDesc:
      'Post-construction dust, paint speck, and grout haze removal so your new flat or house is ready on day one.',
    heroBadge: 'Apartment Cleaning Services in Calicut & Move-In Care',
    h1: 'Move-In & Apartment Cleaning Services in Calicut & Malappuram',
    intro:
      'Taking handover of a newly built apartment in Calicut or shifting into a rented home in Malappuram? Builders leave fine cement haze, stickers on glass, and sawdust inside wardrobes. We make it move-in ready before your lorry arrives.',
    startingPrice: '₹2,999',
    priceUnit: 'empty 2BHK onwards',
    duration: '5 – 8 hours',
    teamSize: '4 – 5 specialists',
    image: '/images/service-move-in-cleaning.jpg',
    iconName: 'KeyRound',
    keywords: [
      'Apartment cleaning services in Calicut',
      'Deep cleaning services in Calicut',
    ],
    includedChecklist: [
      {
        area: 'Post-Handover & Renovation Cleanup',
        items: [
          'Safe razor-scraping of paint specks, putty & adhesive stickers from window glass',
          'Deep vacuuming inside empty wardrobes, kitchen trolleys & lofts',
          'Cement & tile-grout haze treatment on bathroom and balcony floors',
        ],
      },
      {
        area: 'Move-In Sanitization',
        items: [
          'Hospital-grade disinfection of all bathroom fixtures & kitchen sinks',
          'Door frames, switchboards, balcony railings & grill washing',
          'Final floor machine buffing so beds and sofas go onto spotless tiles',
        ],
      },
    ],
    careNotes: [
      'Ideal 24–48 hours before furniture shifting or Grihapravesham / housewarming',
      'Coordinated with apartment association timings in Kozhikode & Malappuram',
    ],
  },
  {
    id: 'nri-home-cleaning',
    path: ROUTES.NRI_HOME_CLEANING,
    navTitle: 'NRI Home Cleaning',
    title: 'NRI Home & Pre-Return Villa Cleaning',
    shortDesc:
      'Complete locked-house revival before your family arrives from the Gulf—with live WhatsApp photo & video proof.',
    heroBadge: 'NRI Home Cleaning Kerala • Gulf-Return Ready',
    h1: 'NRI Home Cleaning in Kerala & House Cleaning Before Gulf Return',
    intro:
      'When a family villa in Kondotty, Kottakkal, Malappuram, or Kozhikode stays locked for months, dust, cobwebs, musty odors, and bathroom scale build up fast. Book remotely from UAE, Saudi Arabia, Qatar, Oman, or Bahrain—our verified team coordinates keys with your local caretaker and sends room-by-room video updates.',
    startingPrice: '₹3,999',
    priceUnit: 'full locked-home revival',
    duration: '6 – 9 hours',
    teamSize: '4 – 6 specialists',
    image: '/images/nri-villa-kerala.jpg',
    iconName: 'PlaneLanding',
    keywords: [
      'NRI home cleaning Kerala',
      'House cleaning before Gulf return',
      'Villa cleaning services in Kerala',
      'House cleaning services in Kondotty',
    ],
    includedChecklist: [
      {
        area: 'Remote NRI Convenience',
        items: [
          'Single-point WhatsApp booking with Gulf & Indian time-zone support',
          'Key pickup/handover coordination with your local relative or caretaker',
          'Before-and-after photos & live video walkthrough before sign-off',
        ],
      },
      {
        area: 'Locked-Villa Revival Scope',
        items: [
          'Full airing, cobweb clearing, ceiling fans, chandeliers & wall dusting',
          'Mattress, sofa & curtain HEPA vacuuming + musty odor freshness treatment',
          'All bathrooms descaled, flushed & sanitized + overhead tank tap check',
          'Sit-out, portico, car porch & front courtyard pressure/scrub wash',
        ],
      },
    ],
    careNotes: [
      'Popular 2–3 days before Karipur (Calicut International Airport) flight arrivals',
      'Recurring quarterly maintenance plans available for locked NRI villas',
    ],
  },
];

export const LOCATIONS = {
  kozhikode: {
    id: 'kozhikode',
    path: ROUTES.KOZHIKODE,
    city: 'Kozhikode',
    altCity: 'Calicut',
    badge: 'Local Hub: Thondayad Bypass & Nadakkavu',
    h1: 'House & Deep Cleaning Services in Kozhikode (Calicut)',
    subtitle:
      'Trusted local crews for apartment cleaning services in Calicut, coastal villa deep cleaning, and bathroom descaling—arriving in navy blue KleanKart uniforms.',
    keywords: [
      'House cleaning services in Kozhikode',
      'Deep cleaning services in Calicut',
      'Bathroom cleaning services in Kozhikode',
      'Apartment cleaning services in Calicut',
    ],
    image: '/images/service-house-cleaning.jpg',
    areasServed: [
      'Nadakkavu',
      'Mavoor Road',
      'Thondayad & Hilite City',
      'West Hill & Calicut Beach',
      'Medical College & Kovoor',
      'Pantheerankavu',
      'Chevayur',
      'Vellayil',
      'Kunnamangalam',
      'Feroke & Ramanattukara',
    ],
    localChallenges: [
      {
        title: 'Coastal Humidity & Monsoon Mould',
        desc: 'Homes near West Hill, Vellayil, and Beach Road face dampness in bathroom grout and wardrobes. We use anti-fungal non-acid treatments that eliminate spores safely.',
      },
      {
        title: 'Red Laterite Dust Along NH66',
        desc: 'Fine red soil along Thondayad, Pantheerankavu, and Ramanattukara settles deep in UPVC window channels and balcony railings. Our wet-dry extractors flush tracks clean.',
      },
      {
        title: 'High-Rise Apartment Standards',
        desc: 'We coordinate service lift bookings, visitor passes, and society hours across gated apartments in Hilite City, Mavoor Road, and Nadakkavu.',
      },
    ],
    completedProjects: [
      {
        title: '3BHK Apartment Deep Clean near Hilite City, Thondayad',
        propertyType: '1,680 sq.ft High-Rise Flat',
        locality: 'Thondayad Bypass, Kozhikode',
        crewAndTime: '4-Member Team • 5.5 Hours',
        scope:
          'Full apartment cleaning service in Calicut including kitchen chimney degreasing, balcony glass red-dust extraction, and 3-bathroom hard-water descaling.',
        outcome: 'Handed over spotless same evening ahead of family function.',
      },
      {
        title: '4BHK Coastal Villa Monsoon & Bathroom Restoration',
        propertyType: '2,900 sq.ft Two-Story Villa',
        locality: 'West Hill, Kozhikode',
        crewAndTime: '5-Member Team • 7 Hours',
        scope:
          'Deep cleaning of 4 bathrooms (grout brightening + glass shower descaling), teak staircase detailing, and living room vitrified floor scrubbing.',
        outcome: 'Zero damp odor; shower glass restored to crystal clarity.',
      },
      {
        title: 'Move-In Apartment Sanitization off Mavoor Road',
        propertyType: '2BHK Newly Renovated Flat',
        locality: 'Nadakkavu, Kozhikode',
        crewAndTime: '3-Member Team • 4 Hours',
        scope:
          'Paint speck removal from window panes, wardrobe interior vacuuming, modular kitchen drawer wipe-down, and bathroom disinfection.',
        outcome: 'Ready for furniture shifting the very next morning.',
      },
      {
        title: 'Pre-Return NRI House Cleaning near Medical College',
        propertyType: '3BHK Independent Home (Locked 8 Months)',
        locality: 'Kovoor, Kozhikode',
        crewAndTime: '4-Member Team • 6 Hours',
        scope:
          'Full house cleaning before Gulf return: cobweb clearing, mattress & sofa vacuuming, kitchen sanitization, and sit-out washing with WhatsApp video proof sent to Dubai.',
        outcome: 'Homeowner landed at Karipur and walked straight into a fresh home.',
      },
    ],
  },
  malappuram: {
    id: 'malappuram',
    path: ROUTES.MALAPPURAM,
    city: 'Malappuram',
    altCity: 'Kondotty & Kottakkal',
    badge: 'Local Route: Malappuram • Kondotty • Kottakkal',
    h1: 'Home Cleaning Services in Malappuram, Kondotty & Kottakkal',
    subtitle:
      'Dedicated teams for spacious family homes, NRI villa cleaning before Gulf return, and trusted deep cleaning across Malappuram district.',
    keywords: [
      'Home cleaning services in Malappuram',
      'House cleaning services in Kondotty',
      'Cleaning company in Kottakkal',
      'House cleaning before Gulf return',
      'NRI home cleaning Kerala',
    ],
    image: '/images/nri-villa-kerala.jpg',
    areasServed: [
      'Malappuram Town (Up Hill & Down Hill)',
      'Kondotty & Karipur Airport Road',
      'Kottakkal (Changuvetty & Edarikode)',
      'Manjeri',
      'Perinthalmanna',
      'Tirur',
      'Vengara',
      'Valanchery',
      'Nilambur Road',
    ],
    localChallenges: [
      {
        title: 'Locked NRI Villas & Gulf-Return Prep',
        desc: 'Many villas in Kondotty, Kottakkal, and Vengara stay closed for months. We coordinate directly on WhatsApp with families in GCC countries and refresh the entire property before arrival.',
      },
      {
        title: 'Well & Borewell Hard-Water Scaling',
        desc: 'Mineral-rich well water across Malappuram leaves stubborn chalky rings on bathroom taps and tiles. Our non-acid descaling restores chrome and ceramic finish safely.',
      },
      {
        title: 'Large Multi-Kitchen & Courtyard Homes',
        desc: 'Malappuram homes often feature both a show kitchen and a traditional work kitchen plus wide paved courtyards—our 5-to-6 member villa crews handle every zone thoroughly.',
      },
    ],
    completedProjects: [
      {
        title: '5BHK NRI Villa Pre-Gulf Return Revival in Kondotty',
        propertyType: '3,600 sq.ft Villa (Locked 10 Months)',
        locality: 'Near Karipur Airport Road, Kondotty',
        crewAndTime: '6-Member Team • 8 Hours',
        scope:
          'House cleaning services in Kondotty covering 5 bathrooms, chandelier & ceiling fan detailing, dual kitchen degreasing, sofa vacuuming, and interlocking courtyard wash.',
        outcome: 'Live WhatsApp walkthrough approved from Sharjah before flight.',
      },
      {
        title: '4BHK Family Villa Deep Clean in Kottakkal',
        propertyType: '2,750 sq.ft Residence',
        locality: 'Changuvetty, Kottakkal',
        crewAndTime: '5-Member Team • 6.5 Hours',
        scope:
          'Complete home cleaning by our Kottakkal crew: modular + work kitchen chimney degreasing, granite floor polishing, and glass balcony cleaning.',
        outcome: 'Completed in one day ahead of family wedding guests.',
      },
      {
        title: '3BHK Occupied Home Deep Clean in Malappuram Town',
        propertyType: '1,950 sq.ft House',
        locality: 'Down Hill, Malappuram',
        crewAndTime: '4-Member Team • 5 Hours',
        scope:
          'Comprehensive home cleaning services in Malappuram including loft dusting, window grill washing, mattress extraction, and 3 bathroom sanitizations.',
        outcome: '5-star review for punctual 8:00 AM arrival and polite uniformed staff.',
      },
      {
        title: 'Move-In Newly Built House Cleaning in Manjeri',
        propertyType: '3BHK New Construction',
        locality: 'Bypass Road, Manjeri',
        crewAndTime: '4-Member Team • 6 Hours',
        scope:
          'Post-construction cement-haze removal from bathroom tiles, window sticker & paint speck cleanup, and kitchen cabinet sanitization.',
        outcome: 'Move-in ready 48 hours prior to housewarming.',
      },
    ],
  },
};

export const PRICING_PACKAGES = [
  {
    id: '1bhk-2bhk',
    name: 'Apartment Essential',
    target: '1 BHK – 2 BHK Flats & Compact Homes',
    price: '₹2,499',
    unit: 'starting (1 BHK) / ₹3,299 (2 BHK)',
    popular: false,
    features: [
      'All bedrooms, living & dining deep dusting',
      '1–2 bathrooms descaled & disinfected',
      'Kitchen countertop, sink & exterior cabinets',
      'Window tracks, fans & vitrified floor mopping',
      '3 uniformed KleanKart specialists (4–5 hrs)',
    ],
  },
  {
    id: '3bhk-villa',
    name: 'Complete Home & Villa',
    target: '3 BHK Flats & Independent Houses',
    price: '₹4,499',
    unit: 'complete package',
    popular: true,
    features: [
      'Everything in Apartment Essential included',
      'Up to 3 bathrooms anti-fungal grout & glass descaling',
      'Full kitchen chimney, hob & backsplash degreasing',
      'Single-disc floor scrubbing + balcony wash',
      'Sofa & mattress dry HEPA vacuuming included',
    ],
  },
  {
    id: 'nri-villa',
    name: 'NRI Villa & Pre-Return Care',
    target: '4 BHK+ Villas & Locked Gulf Homes',
    price: '₹5,999',
    unit: 'onwards (custom by sq.ft)',
    popular: false,
    features: [
      'Locked-home revival for 4+ BHK villas in Kerala',
      '4+ bathrooms, show kitchen & work kitchen',
      'Sit-out, portico & front courtyard wash',
      'Caretaker key coordination + WhatsApp video proof',
      '4–6 member crew • 1-day completion guarantee',
    ],
  },
];

export const SPECIALIST_RATES = [
  { service: 'Bathroom Deep Cleaning & Descaling', price: '₹499 / bathroom', note: 'Combo of 3 bathrooms at ₹1,299' },
  { service: 'Modular Kitchen Deep Degreasing', price: '₹1,499 onwards', note: 'Includes chimney & hob detailing' },
  { service: 'Move-In Empty Apartment Clean (2BHK)', price: '₹2,999 onwards', note: 'Includes paint speck & grout haze care' },
  { service: 'Sofa / Mattress Extraction Add-On', price: '₹799 onwards', note: 'Available with any home clean' },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Instant Estimate & Slot',
    desc: 'Pick your service and district (Kozhikode or Malappuram) online or via WhatsApp in under 60 seconds.',
  },
  {
    num: '02',
    title: 'Uniformed Crew Arrives On Time',
    desc: 'Background-verified technicians arrive in crisp navy blue KleanKart polos with eco-safe solutions and machines.',
  },
  {
    num: '03',
    title: 'Room-by-Room Deep Cleaning',
    desc: 'We follow a structured checklist covering ceilings, glass tracks, bathrooms, kitchen grease, and floors.',
  },
  {
    num: '04',
    title: 'Walkthrough or WhatsApp Video Proof',
    desc: 'Inspect every room in person—or receive live video & photo verification if you booked from the Gulf.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Najeeb Rahman',
    initials: 'NR',
    avatarColor: 'bg-[#5B46F6]',
    location: 'Kondotty, Malappuram (Dubai NRI)',
    tag: 'NRI Villa Pre-Return',
    rating: 5,
    quote:
      'Booked from Dubai two days before flying into Karipur. KleanKart collected the keys from my uncle, cleaned our 5BHK villa in Kondotty top to bottom, and sent clear WhatsApp videos of every bathroom and kitchen.',
  },
  {
    id: 2,
    name: 'Dr. Anjali Menon',
    initials: 'AM',
    avatarColor: 'bg-emerald-600',
    location: 'Nadakkavu, Kozhikode',
    tag: '3BHK Deep Cleaning',
    rating: 5,
    quote:
      'Very polite, punctual crew in neat navy uniforms. They removed months of red dust from our balcony sliding tracks and left all three bathrooms sparkling without strong acid smells.',
  },
  {
    id: 3,
    name: 'Shameer K.',
    initials: 'SK',
    avatarColor: 'bg-amber-600',
    location: 'Kottakkal, Malappuram',
    tag: 'Kitchen & Bathroom Care',
    rating: 5,
    quote:
      'Best cleaning company in Kottakkal we have tried. Our granite counter, chimney filters, and work kitchen looked brand new right before our family wedding.',
  },
  {
    id: 4,
    name: 'Fathima & Roshan',
    initials: 'FR',
    avatarColor: 'bg-indigo-500',
    location: 'Thondayad, Calicut',
    tag: 'Move-In Apartment Clean',
    rating: 5,
    quote:
      'We hired KleanKart for apartment cleaning before shifting near Hilite City. Paint dots on the glass and fine cement dust inside wardrobes were completely gone in five hours.',
  },
];

export const CREW_HIGHLIGHTS = [
  {
    id: 'kozhikode-crew',
    name: 'Kozhikode & Calicut Crew',
    role: 'Thondayad • Nadakkavu • West Hill',
    image: '/images/hero-kerala-team.jpg',
    bio: 'Uniformed Calicut specialists handling high-rise apartments, coastal villas, and bathroom descaling.',
    href: ROUTES.KOZHIKODE,
  },
  {
    id: 'malappuram-crew',
    name: 'Malappuram & Kondotty Team',
    role: 'Kondotty • Kottakkal • Manjeri',
    image: '/images/service-move-in-cleaning.jpg',
    bio: 'Dedicated Gulf-corridor crew in signature navy blue polos for family residences and move-in homes.',
    href: ROUTES.MALAPPURAM,
  },
  {
    id: 'nri-crew',
    name: 'NRI Pre-Return Specialists',
    role: 'Karipur Airport & Locked Villas',
    image: '/images/nri-villa-kerala.jpg',
    bio: 'Caretaker key pickup, full locked-home revival, and room-by-room WhatsApp video walkthroughs.',
    href: ROUTES.NRI_HOME_CLEANING,
  },
  {
    id: 'kitchen-bath-crew',
    name: 'Kitchen & Bath Detailers',
    role: 'Non-Acid Descaling & Degreasing',
    image: '/images/service-kitchen-cleaning.jpg',
    bio: 'Food-safe chimney degreasing and mineral scale removal tailored for Kerala homes.',
    href: ROUTES.KITCHEN_CLEANING,
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'proj-calicut',
    category: 'Kozhikode • 3BHK Flat',
    date: 'Thondayad Bypass',
    title: '3BHK Apartment Deep Clean Near Hilite City, Calicut',
    image: '/images/service-house-cleaning.jpg',
    href: ROUTES.KOZHIKODE,
    excerpt:
      '4-member KleanKart crew completed chimney degreasing, red laterite balcony track extraction, and 3-bathroom descaling in 5.5 hours.',
  },
  {
    id: 'proj-kondotty',
    category: 'Kondotty • NRI Villa',
    date: 'Karipur Corridor',
    title: '5BHK NRI Villa Pre-Gulf Return Cleaning in Kondotty',
    image: '/images/nri-villa-kerala.jpg',
    href: ROUTES.MALAPPURAM,
    excerpt:
      'Locked 10 months—revived in one day with 5-bathroom descaling, courtyard wash, and live WhatsApp video proof sent to Sharjah.',
  },
  {
    id: 'proj-kottakkal',
    category: 'Kottakkal • Bathroom & Kitchen',
    date: 'Changuvetty',
    title: '4BHK Family Villa Kitchen & Bathroom Restoration in Kottakkal',
    image: '/images/service-bathroom-cleaning.jpg',
    href: ROUTES.MALAPPURAM,
    excerpt:
      'Dual show + work kitchen degreasing, granite buffing, and non-acid glass shower descaling finished ahead of wedding guests.',
  },
];

export const GLOBAL_FAQS = [
  {
    q: 'Do you bring your own cleaning machines and solutions?',
    a: 'Yes. Every KleanKart crew arrives with commercial HEPA vacuum cleaners, single-disc floor scrubbers (where needed), microfiber kits, and biodegradable, non-acid cleaning agents.',
  },
  {
    q: 'How can NRIs in the Gulf book house cleaning before returning to Kerala?',
    a: 'You can book directly on our website or message us on WhatsApp. We coordinate key handover with your local caretaker or relative in Kozhikode or Malappuram and send before/after photos and a video walkthrough upon completion.',
  },
  {
    q: 'Are your cleaners background-verified and uniformed?',
    a: 'Yes. All KleanKart specialists are full-time trained staff wearing our signature navy blue polo with the embroidered KleanKart logo, carrying company ID.',
  },
  {
    q: 'How soon do floors and bathrooms dry after deep cleaning?',
    a: 'Because we use controlled moisture and microfiber extraction rather than flooding rooms, vitrified floors and bathrooms are dry and ready for use within 30 to 45 minutes.',
  },
  {
    q: 'Which areas in Kozhikode and Malappuram do you cover?',
    a: 'We cover Kozhikode (Nadakkavu, Mavoor Road, Thondayad, West Hill, Medical College, Pantheerankavu, Feroke) and Malappuram (Malappuram Town, Kondotty, Kottakkal, Manjeri, Perinthalmanna, Tirur, Vengara).',
  },
];
