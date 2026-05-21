/* ══════════════════════════════════════════
   LUDWIG — SVG Icon Library
   ══════════════════════════════════════════ */

const ICONS = {
  // ── Spec icons (smaller, 16px) ──
  bed:       `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16M22 4v16M2 12h20M7 12V8h10v4"/></svg>`,
  bath:      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a4 4 0 01-4 4H8a4 4 0 01-4-4v-3z"/><path d="M6 12V5a2 2 0 012-2h1"/><line x1="4" y1="20" x2="3" y2="22"/><line x1="20" y1="20" x2="21" y2="22"/></svg>`,
  guests:    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4a4 4 0 014 4v2"/><path d="M16 3.13a4 4 0 010 7.75"/><path d="M21 21v-2a4 4 0 00-3-3.87"/></svg>`,
  size:      `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L15 9M3 21l6-6"/><path d="M21 3h-6M21 3v6M3 21h6M3 21v-6"/></svg>`,
  floor:     `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 9v6M15 9v6"/></svg>`,
  balcony:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M5 20V8h14v12M9 20V8M15 20V8M5 12h4M15 12h4"/></svg>`,

  // ── Amenity icons (larger, 20px) ──
  wifi:      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>`,
  climate:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M4.93 7.07l14.14 7.07M2 12h20M4.93 16.93l14.14-7.07"/><circle cx="12" cy="12" r="3"/></svg>`,
  laundry:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><path d="M5 7h1M8 7h1"/></svg>`,
  parking:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 010 6H9"/></svg>`,
  key:       `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M12 11l9-9"/><path d="M17.5 5.5l2 2M14 9l2 2"/></svg>`,
  tv:        `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 20h8M12 18v2"/></svg>`,
  coffee:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>`,
  gym:       `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h1.5v11H6.5zM16 6.5h1.5v11H16z"/><path d="M2 9h4.5M17.5 9H22M2 15h4.5M17.5 15H22M9 9v6M15 9v6"/></svg>`,
  design:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
  view:      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  bike:      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 100-2 1 1 0 000 2z"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/></svg>`,
  heritage:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M16 10v11M12 10v11"/></svg>`,
  river:     `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0"/><path d="M2 12c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0"/><path d="M2 6c1.5-2 3-2 4.5 0s3 2 4.5 0 3-2 4.5 0 3 2 4.5 0"/></svg>`,
  library:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
  garden:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22V12"/><path d="M12 12C12 8 9 4 5 4c-1 5 2 9 7 8"/><path d="M12 12c0-4 3-8 7-8 1 5-2 9-7 8"/></svg>`,
  terrace:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18M5 20V8h14v12M9 20V8M15 20V8M5 12h4M15 12h4"/></svg>`,
  city:      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="9" height="13"/><rect x="13" y="4" width="9" height="17"/><path d="M5 12h3M5 16h3M14 8h3M14 12h3M14 16h3"/></svg>`,
  luggage:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="8" width="12" height="14" rx="1"/><path d="M9 8V6a3 3 0 016 0v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>`,
  tips:      `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
  panorama:  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 00-2 2v14a2 2 0 002 2h3M16 3h3a2 2 0 012 2v14a2 2 0 01-2 2h-3"/><polyline points="8 8 12 4 16 8"/><line x1="12" y1="4" x2="12" y2="20"/></svg>`,
  dining:    `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 00-5 5v6c0 1.1.9 2 2 2h3z"/><path d="M21 15v7"/></svg>`,
  champagne: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8.21 13.89L7 23h10l-1.21-9.11"/><path d="M7.46 7.22C7.16 5.91 7 4.58 7 3h10c0 1.58-.16 2.91-.46 4.22"/><path d="M11 7c.35.94.86 1.8 1.5 2.56C14.29 11.4 16 14.1 16 17H8c0-2.9 1.71-5.6 3.5-7.44C12.14 8.8 12.65 7.94 13 7"/></svg>`,
  concierge: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 019 9H3a9 9 0 019-9z"/><path d="M3 12h18M12 3v1M5 12v1M19 12v1"/><path d="M3 20h18"/></svg>`,
  kitchen:   `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>`,
  sauna:     `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 2.5-.5 4-1 6s.5 3.5 1 6"/><path d="M8 4c.5 2.5-.5 4-1 6s.5 3.5 1 6"/><path d="M16 4c.5 2.5-.5 4-1 6s.5 3.5 1 6"/><path d="M3 19h18v2H3z"/></svg>`,
};

/* ══════════════════════════════════════════
   LUDWIG — Apartment Data (Full Content)
   ══════════════════════════════════════════ */

const APARTMENTS = [
  {
    id: 'maxvorstadt',
    name: 'Ludwig Maxvorstadt',
    tagline: 'Im Herzen des Kunstquartiers',
    district: 'Maxvorstadt',
    size: 120,
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    floor: '5. Etage',
    balcony: true,
    pricePerNight: 249,
    cleaningFee: 95,
    rating: 4.97,
    reviewCount: 52,
    badge: 'Editors Pick',
    lat: 48.1489, lng: 11.5626,
    address: 'Theresienstraße 33, 80333 München',
    tags: ['Museen', 'Kunstquartier', 'Altbau', 'Balkon'],
    shortDescription: 'Lichtdurchflutetes Designer-Apartment mit Panoramablick über die Münchner Dächer — direkt neben der Pinakothek.',
    description: 'Erleben Sie München von seiner schönsten Seite. Dieses großzügige 120 m² Apartment befindet sich im 5. Stockwerk eines denkmalgeschützten Altbaus in Maxvorstadt — unmittelbar neben der Pinakothek der Moderne und dem Museumsquartier.\n\nHochwertige Designermöbel von B&B Italia, eine vollausgestattete Küche mit Siemens-Geräten und ein sonniger Westbalkon mit Blick über die Dächer Münchens machen Ihren Aufenthalt unvergesslich. Die hohen Stuckdecken und Originaldielen verbinden die Geschichte des Gebäudes mit modernem Komfort.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Maxvorstadt/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=maxvorstadt'
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1400&q=90',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=90',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1400&q=90',
      'https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=1400&q=90',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=1400&q=90',
    ],
    highlights: ['5 Gehmin. zur Pinakothek', 'Westbalkon mit Stadtblick', 'Altbau mit Stuck & Diele', '120 m² auf einer Etage'],
    amenities: [
      { icon: 'bath',    label: '2 vollausgestattete Bäder' },
      { icon: 'kitchen', label: 'Küche mit Siemens-Geräten' },
      { icon: 'view',    label: 'Balkon mit Stadtblick (West)' },
      { icon: 'wifi',    label: 'Glasfaser-WLAN (500 Mbit)' },
      { icon: 'climate', label: 'Klimaanlage & Heizung' },
      { icon: 'laundry', label: 'Waschmaschine & Trockner' },
      { icon: 'parking', label: 'Tiefgaragenstellplatz' },
      { icon: 'key',     label: 'Flexibler Self Check-in' },
      { icon: 'tv',      label: 'Smart TV 65" (Netflix)' },
      { icon: 'coffee',  label: 'Nespresso & Kaffeevollautomat' },
      { icon: 'gym',     label: 'Fitnessraum im Haus' },
      { icon: 'design',  label: 'Designermöbel B&B Italia' },
    ],
    nearby: [
      { name: 'Pinakothek der Moderne', time: '5 Min. zu Fuß' },
      { name: 'Alte Pinakothek', time: '7 Min. zu Fuß' },
      { name: 'Café Luitpold', time: '10 Min. zu Fuß' },
      { name: 'Stiglmaierplatz (U-Bahn)', time: '8 Min. zu Fuß' },
    ]
  },
  {
    id: 'schwabing',
    name: 'Ludwig Schwabing',
    tagline: 'Bohèmes Flair am Englischen Garten',
    district: 'Schwabing',
    size: 72,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    floor: '3. Etage',
    balcony: true,
    pricePerNight: 179,
    cleaningFee: 65,
    rating: 4.93,
    reviewCount: 38,
    badge: null,
    lat: 48.1537, lng: 11.5907,
    address: 'Kaulbachstraße 24, 80539 München',
    tags: ['Englischer Garten', 'Cafés', 'Terrasse', 'Ruhige Lage'],
    shortDescription: 'Stilvoll möbliertes Apartment mit Südterrasse in Münchens lebendigstem Szeneviertel — 5 Minuten zum Englischen Garten.',
    description: 'Schwabing — das Künstler- und Intellektuellenviertel Münchens. Dieses charmante 72 m² Apartment mit großer Südterrasse liegt nur 5 Gehminuten vom Englischen Garten entfernt.\n\nUmgeben von den besten Cafés, Galerien und Restaurants der Stadt ist es die perfekte Basis für alle, die das echte München entdecken möchten. Morgens Café Frühstück auf der Terrasse, mittags im Englischen Garten spazieren — abends in einem der unzähligen Schwabing-Restaurants.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Schwabing/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=schwabing'
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=90',
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1400&q=90',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&q=90',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=90',
    ],
    highlights: ['5 Min. zum Englischen Garten', 'Große Südterrasse', 'Bestes Café-Viertel Münchens', 'Ruhige Innenstadtlage'],
    amenities: [
      { icon: 'terrace', label: 'Südterrasse (12 m²)' },
      { icon: 'kitchen', label: 'Vollausgestattete Küche' },
      { icon: 'wifi',    label: 'Highspeed-WLAN' },
      { icon: 'climate', label: 'Klimaanlage' },
      { icon: 'laundry', label: 'Waschmaschine' },
      { icon: 'key',     label: 'Self Check-in' },
      { icon: 'tv',      label: 'Smart TV (Netflix, Disney+)' },
      { icon: 'coffee',  label: 'Kaffeevollautomat' },
      { icon: 'bike',    label: 'Fahrräder inklusive (2×)' },
      { icon: 'bath',    label: 'Regendusche & Badewanne' },
    ],
    nearby: [
      { name: 'Englischer Garten Eingang', time: '5 Min. zu Fuß' },
      { name: 'Münchner Freiheit (U-Bahn)', time: '3 Min. zu Fuß' },
      { name: 'Café Reitschule', time: '8 Min. zu Fuß' },
      { name: 'Eisbach Surfen', time: '10 Min. Fahrrad' },
    ]
  },
  {
    id: 'lehel',
    name: 'Ludwig Lehel',
    tagline: 'Klassische Eleganz nahe der Isar',
    district: 'Lehel',
    size: 98,
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    floor: '2. Etage',
    balcony: false,
    pricePerNight: 225,
    cleaningFee: 80,
    rating: 4.91,
    reviewCount: 29,
    badge: null,
    lat: 48.1284, lng: 11.5901,
    address: 'Ehrhardtstraße 8, 80469 München',
    tags: ['Isar', 'Altbau', 'Englischer Garten', 'Ruhig'],
    shortDescription: 'Altbaujuwel mit Originalstuck und hohen Decken — wenige Schritte zur Isar und zum Deutschen Museum.',
    description: 'Lehel ist eines der begehrtesten und ruhigsten Viertel Münchens. Dieses exklusive 98 m² Altbau-Apartment überzeugt mit originalen Stuckverzierungen, 3,20 m hohen Decken und einem zeitlosen, eleganten Interieur.\n\nDie Isar ist in 3 Minuten zu Fuß erreichbar — ideal zum Spazieren, Radeln oder für ein spontanes Flussbad. Das Deutsche Museum und das Isartor sind gleichfalls in der Nähe.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Lehel/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=lehel'
    images: [
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1400&q=90',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1400&q=90',
      'https://images.unsplash.com/photo-1560184897-ae75f418493e?w=1400&q=90',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1400&q=90',
    ],
    highlights: ['3 Min. zur Isar', 'Original-Stuckdecken (3,20 m)', 'Ruhigstes Viertel Münchens', 'Zwei Schlafzimmer im Altbau'],
    amenities: [
      { icon: 'heritage', label: 'Altbau mit Originalstuck' },
      { icon: 'kitchen',  label: 'Voll ausgestattete Küche' },
      { icon: 'river',    label: 'Isar in 3 Min. zu Fuß' },
      { icon: 'wifi',     label: 'Highspeed-WLAN' },
      { icon: 'laundry',  label: 'Waschmaschine' },
      { icon: 'key',      label: 'Self Check-in' },
      { icon: 'tv',       label: 'Smart TV' },
      { icon: 'coffee',   label: 'Nespresso-Maschine' },
      { icon: 'library',  label: 'Kuratierte Bibliothek' },
      { icon: 'garden',   label: 'Innenhof mit Bänken' },
    ],
    nearby: [
      { name: 'Isar / Deutsches Museum', time: '3 Min. zu Fuß' },
      { name: 'Lehel (U-Bahn)', time: '4 Min. zu Fuß' },
      { name: 'Maximilianstraße', time: '7 Min. zu Fuß' },
      { name: 'Isartor / Viktualienmarkt', time: '12 Min. zu Fuß' },
    ]
  },
  {
    id: 'altstadt',
    name: 'Ludwig Altstadt',
    tagline: 'Mitten im Herzen Münchens',
    district: 'Altstadt',
    size: 58,
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    floor: '4. Etage',
    balcony: false,
    pricePerNight: 195,
    cleaningFee: 60,
    rating: 4.88,
    reviewCount: 61,
    badge: 'Beliebt',
    lat: 48.1373, lng: 11.5757,
    address: 'Kaufingerstraße 9, 80331 München',
    tags: ['Marienplatz', 'Innenstadt', 'Fußläufig', 'Kompakt'],
    shortDescription: 'Elegantes Apartment auf 58 m² — zu Fuß zu Marienplatz, Viktualienmarkt und den besten Restaurants der Stadt.',
    description: 'Mitten in München — und doch ein ruhiges Rückzugsort. Dieses raffiniert gestaltete 58 m² Apartment liegt im vierten Stockwerk eines historischen Gebäudes in der Altstadt, nur wenige Gehminuten vom Marienplatz entfernt.\n\nIdeal für Paare oder Alleinreisende, die das Beste der Stadt zu Fuß entdecken möchten. Abends die Tür aufmachen und schon ist man im Herzen von München — Biergarten, Oper, Isartor, alles in Reichweite.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Altstadt/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=altstadt'
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1400&q=90',
      'https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=1400&q=90',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=90',
      'https://images.unsplash.com/photo-1560448075-bb485b067938?w=1400&q=90',
    ],
    highlights: ['3 Min. zum Marienplatz', 'Viktualienmarkt zu Fuß', 'Ruhige Innenhof-Lage', 'Perfekt für Paare'],
    amenities: [
      { icon: 'city',    label: 'Beste Stadtlage Münchens' },
      { icon: 'kitchen', label: 'Vollausgestattete Küche' },
      { icon: 'wifi',    label: 'Highspeed-WLAN' },
      { icon: 'climate', label: 'Klimaanlage' },
      { icon: 'key',     label: 'Self Check-in (24h)' },
      { icon: 'tv',      label: 'Smart TV' },
      { icon: 'coffee',  label: 'Espressomaschine' },
      { icon: 'luggage', label: 'Kostenlose Gepäckaufbewahrung' },
      { icon: 'tips',    label: 'Stadtführer & Tipps' },
    ],
    nearby: [
      { name: 'Marienplatz / Rathaus', time: '3 Min. zu Fuß' },
      { name: 'Viktualienmarkt', time: '5 Min. zu Fuß' },
      { name: 'Hofbräuhaus', time: '6 Min. zu Fuß' },
      { name: 'Maximilianstraße (Shopping)', time: '8 Min. zu Fuß' },
    ]
  },
  {
    id: 'haidhausen',
    name: 'Ludwig Haidhausen',
    tagline: 'Urbanes Gartenparadies im Osten',
    district: 'Haidhausen',
    size: 108,
    guests: 4,
    bedrooms: 2,
    bathrooms: 2,
    floor: 'Erdgeschoss',
    balcony: true,
    pricePerNight: 215,
    cleaningFee: 85,
    rating: 4.95,
    reviewCount: 44,
    badge: null,
    lat: 48.1311, lng: 11.5992,
    address: 'Innere Wiener Str. 37, 81667 München',
    tags: ['Privater Garten', 'Restaurants', 'Kreativviertel', 'Isar-Nähe'],
    shortDescription: 'Stilvolles Gartenapartment im trendigen Haidhausen — direkter Zugang zu einem privaten Garten, umgeben von Münchens bester Gastro.',
    description: 'Haidhausen — kreativ, lebendig, authentisch. Dieses außergewöhnliche 108 m² Erdgeschoss-Apartment besticht durch direkten Zugang zu einem privaten, begrünten Garten (ca. 40 m²).\n\nGenießen Sie Frühstück im Garten, bevor Sie das pulsierende Viertel mit seinen hervorragenden Restaurants, Cafés und Galerien erkunden. Haidhausen ist das Brooklyn von München — urban, authentisch, und trotzdem nur 10 Minuten von der Innenstadt entfernt.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Haidhausen/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=haidhausen'
    images: [
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1400&q=90',
      'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=1400&q=90',
      'https://images.unsplash.com/photo-1556784344-ad913c73cfc4?w=1400&q=90',
      'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=1400&q=90',
    ],
    highlights: ['Privater Garten (40 m²)', '2 Bäder für 4 Gäste', 'Bestes Restaurant-Viertel', 'Fahrräder inklusive'],
    amenities: [
      { icon: 'garden',  label: 'Privater Garten (40 m²)' },
      { icon: 'bath',    label: '2 Bäder (Wanne + Dusche)' },
      { icon: 'kitchen', label: 'Profi-Küche mit Gastroherd' },
      { icon: 'wifi',    label: 'Glasfaser-WLAN (500 Mbit)' },
      { icon: 'climate', label: 'Klimaanlage' },
      { icon: 'laundry', label: 'Waschmaschine & Trockner' },
      { icon: 'parking', label: 'Parkplatz im Hof (kostenlos)' },
      { icon: 'key',     label: 'Self Check-in' },
      { icon: 'tv',      label: 'Smart TV (65")' },
      { icon: 'bike',    label: '2 Fahrräder inklusive' },
      { icon: 'coffee',  label: 'Kaffeevollautomat' },
      { icon: 'terrace', label: 'Gartengarnitur inklusive' },
    ],
    nearby: [
      { name: 'Wiener Platz (Markt)', time: '4 Min. zu Fuß' },
      { name: 'Ostbahnhof', time: '8 Min. zu Fuß' },
      { name: 'Max-Weber-Platz (U-Bahn)', time: '6 Min. zu Fuß' },
      { name: 'Isar / Flaucher', time: '12 Min. Fahrrad' },
    ]
  },
  {
    id: 'bogenhausen',
    name: 'Ludwig Bogenhausen',
    tagline: 'Exklusives Penthouse im Villenviertel',
    district: 'Bogenhausen',
    size: 185,
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    floor: 'Penthouse (7. OG)',
    balcony: true,
    pricePerNight: 385,
    cleaningFee: 150,
    rating: 5.0,
    reviewCount: 19,
    badge: 'Penthouse',
    lat: 48.1465, lng: 11.6048,
    address: 'Holbeinstraße 2A, 81679 München',
    tags: ['Penthouse', 'Alpenblick', 'Dachterrasse', 'Villenviertel'],
    shortDescription: 'Spektakuläres Penthouse mit 40 m² Dachterrasse und 360°-Panoramablick — Alpen, Innenstadt, Englischer Garten auf einen Blick.',
    description: 'Das Nonplusultra unter den Münchner Apartments. Dieses 185 m² Penthouse in Bogenhausen — dem bevorzugten Villenviertel der Münchner Gesellschaft — bietet eine weitläufige 40 m² Dachterrasse mit atemberaubendem 360°-Panoramablick über die Stadt bis zu den Alpen.\n\nDrei großzügige Schlafzimmer, zwei vollausgestattete Bäder, eine offene Gourmet-Küche und ein Wohn-Essbereich der obersten Kategorie machen dieses Apartment zur ersten Wahl für Familien, Gruppen und alle, die München auf höchstem Niveau genießen möchten. Bei Ankunft: gekühlter Champagner.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Bogenhausen/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=bogenhausen'
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1400&q=90',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1400&q=90',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=1400&q=90',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1400&q=90',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1400&q=90',
    ],
    highlights: ['40 m² Dachterrasse + Alpenblick', '3 Schlafzimmer für bis zu 6', 'Champagner bei Ankunft', '7. Etage · Penthouse-Feeling'],
    amenities: [
      { icon: 'panorama',  label: '360° Panorama & Alpenblick' },
      { icon: 'terrace',   label: 'Dachterrasse 40 m² (möbliert)' },
      { icon: 'bath',      label: '2 Bäder (Wanne + ebenerd. Dusche)' },
      { icon: 'dining',    label: 'Gourmet-Küche mit Weinkühler' },
      { icon: 'wifi',      label: 'Glasfaser-WLAN (1 Gbit)' },
      { icon: 'climate',   label: 'Klimaanlage (alle Räume)' },
      { icon: 'laundry',   label: 'Waschmaschine & Trockner' },
      { icon: 'parking',   label: '2× Tiefgaragenstellplatz' },
      { icon: 'gym',       label: 'Fitnessraum + Sauna im Haus' },
      { icon: 'tv',        label: '3× Smart TV (75", 55", 43")' },
      { icon: 'champagne', label: 'Champagner & Willkommenskorb' },
      { icon: 'concierge', label: 'Concierge-Service auf Anfrage' },
    ],
    nearby: [
      { name: 'Prinzregentenstraße', time: '5 Min. zu Fuß' },
      { name: 'Bogenhausen (Bus)', time: '3 Min. zu Fuß' },
      { name: 'Arabella Park / Einkauf', time: '7 Min. zu Fuß' },
      { name: 'Englischer Garten (Rand)', time: '15 Min. Fahrrad' },
    ]
  },
  {
    id: 'tuerkenviertel',
    name: 'Ludwig Türkenviertel',
    tagline: 'Zwischen Akademie und Avantgarde',
    district: 'Türkenviertel',
    size: 85,
    guests: 3,
    bedrooms: 2,
    bathrooms: 1,
    floor: '3. Etage',
    balcony: true,
    pricePerNight: 198,
    cleaningFee: 70,
    rating: 4.96,
    reviewCount: 23,
    badge: 'Neu',
    lat: 48.1503, lng: 11.5769,
    address: 'Amalienstraße 79, 80799 München',
    tags: ['Akademieviertel', 'Galerien', 'Cafés', 'LMU-Nähe'],
    shortDescription: 'Stilvolles Apartment im lebhaften Türkenviertel — umgeben von Galerien, Cafés und dem Flair des Münchner Akademieviertels.',
    description: 'Das Türkenviertel — das Münchner Synonym für Kreativität, Intellekt und urbanes Flair. Dieses 85 m² Apartment in der Amalienstraße liegt im Herzen dieses einzigartigen Viertels, umgeben von Kunstgalerien, unabhängigen Buchhandlungen, Filmclubs und einigen der besten Cafés der Stadt.\n\nDie Ludwig-Maximilians-Universität ist in fünf Minuten zu Fuß erreichbar, die Pinakotheken und der Englische Garten in zehn. Das Apartment selbst verbindet Altbaucharme mit sorgfältig ausgewähltem zeitgenössischem Design — ein Rückzugsort für Neugierige und Kulturbewusste.',
    airbnbUrl: 'https://www.airbnb.de/s/M%C3%BCnchen--Maxvorstadt/homes',
    stripeUrl: null,    // Stripe-Checkout — Coming Soon (LUDWIG eigene Buchungsstrecke geplant)
    // legacy: 'buchung.html?id=tuerkenviertel'
    images: [
      'https://images.unsplash.com/photo-1560448075-bb485b067938?w=1400&q=90',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1400&q=90',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1400&q=90',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=90',
    ],
    highlights: ['Inmitten der Münchner Galerienszene', 'Südbalkon mit Altbauflair', '5 Min. zur LMU', 'Beste Café-Dichte Münchens'],
    amenities: [
      { icon: 'library',  label: 'Kuratierte Kunstbibliothek' },
      { icon: 'kitchen',  label: 'Vollausgestattete Küche' },
      { icon: 'terrace',  label: 'Südbalkon (8 m²)' },
      { icon: 'wifi',     label: 'Glasfaser-WLAN (500 Mbit)' },
      { icon: 'climate',  label: 'Klimaanlage' },
      { icon: 'laundry',  label: 'Waschmaschine' },
      { icon: 'key',      label: 'Self Check-in' },
      { icon: 'tv',       label: 'Smart TV (Netflix)' },
      { icon: 'coffee',   label: 'Kaffeevollautomat' },
      { icon: 'bike',     label: '2 Fahrräder inklusive' },
    ],
    nearby: [
      { name: 'Pinakothek der Moderne', time: '8 Min. zu Fuß' },
      { name: 'LMU München', time: '5 Min. zu Fuß' },
      { name: 'Universität (U-Bahn)', time: '4 Min. zu Fuß' },
      { name: 'Englischer Garten', time: '10 Min. zu Fuß' },
    ]
  }
];

/* ══════════════════════════════════════════
   REVIEWS
   ══════════════════════════════════════════ */

const REVIEWS = [
  {
    id: 1,
    name: 'Sophie K.',
    initials: 'SK',
    location: 'Hamburg',
    rating: 5,
    date: 'März 2025',
    text: 'Absolut traumhaftes Apartment! Die Lage in Maxvorstadt ist perfekt – Museen, Cafés, alles fußläufig. Das Apartment ist noch schöner als auf den Fotos. Der Balkon zum Sonnenuntergang: unvergesslich.',
    apt: 'Ludwig Maxvorstadt',
    aptId: 'maxvorstadt',
    platform: 'Airbnb',
    color: '#8a8070'
  },
  {
    id: 2,
    name: 'Marco R.',
    initials: 'MR',
    location: 'Zürich',
    rating: 5,
    date: 'Februar 2025',
    text: 'Wir haben schon viele Apartments gemietet, aber Ludwig setzt Maßstäbe. Die Ausstattung ist auf echtem 5-Sterne-Niveau, das Team ist immer erreichbar, und der Ausblick vom Penthouse hat uns sprachlos gemacht.',
    apt: 'Ludwig Bogenhausen',
    aptId: 'bogenhausen',
    platform: 'Direktbuchung',
    color: '#c9b996'
  },
  {
    id: 3,
    name: 'Anna & Tom B.',
    initials: 'AT',
    location: 'Berlin',
    rating: 5,
    date: 'Januar 2025',
    text: 'Der Garten in Haidhausen war für uns der absolute Höhepunkt. Morgens Kaffee im Grünen, abends die besten Restaurants Münchens um die Ecke – so sollte Urlaub immer sein. Kommen definitiv wieder!',
    apt: 'Ludwig Haidhausen',
    aptId: 'haidhausen',
    platform: 'Airbnb',
    color: '#8a8070'
  },
  {
    id: 4,
    name: 'Florian M.',
    initials: 'FM',
    location: 'Wien',
    rating: 5,
    date: 'Dezember 2024',
    text: 'Das Penthouse in Bogenhausen hat uns einfach platt gemacht. Der Blick auf die Alpen beim Frühstück auf der Terrasse – so etwas Besonderes. Louis und sein Team sind außergewöhnliche Gastgeber.',
    apt: 'Ludwig Bogenhausen',
    aptId: 'bogenhausen',
    platform: 'Direktbuchung',
    color: '#c9b996'
  },
  {
    id: 5,
    name: 'Julia W.',
    initials: 'JW',
    location: 'München',
    rating: 5,
    date: 'November 2024',
    text: 'Habe das Lehel-Apartment für Gäste aus New York gebucht – die waren begeistert. Die Stuckdecken, die Ruhe, die Isarnähe. Sie haben gefragt, ob sie einziehen können.',
    apt: 'Ludwig Lehel',
    aptId: 'lehel',
    platform: 'Direktbuchung',
    color: '#8a8070'
  },
  {
    id: 6,
    name: 'David S.',
    initials: 'DS',
    location: 'London',
    rating: 5,
    date: 'Oktober 2024',
    text: 'Stayed in the Altstadt apartment during Oktoberfest – perfect location, everything walking distance. The apartment itself is beautifully designed and very quiet despite being right in the center.',
    apt: 'Ludwig Altstadt',
    aptId: 'altstadt',
    platform: 'Airbnb',
    color: '#c9b996'
  },
  {
    id: 7,
    name: 'Lena & Paul H.',
    initials: 'LP',
    location: 'Stuttgart',
    rating: 5,
    date: 'September 2024',
    text: 'Das Schwabing-Apartment ist genau das, was wir gesucht haben – entspannt, stilvoll, und trotzdem mittendrin. Die Fahrräder haben wir jeden Tag benutzt. Ludwig ist einfach die beste Art, München zu erleben.',
    apt: 'Ludwig Schwabing',
    aptId: 'schwabing',
    platform: 'Airbnb',
    color: '#8a8070'
  },
  {
    id: 8,
    name: 'Christina B.',
    initials: 'CB',
    location: 'Düsseldorf',
    rating: 5,
    date: 'August 2024',
    text: 'Maxvorstadt für eine Woche – wir sind durch alle Pinakotheken, haben die besten Cafés entdeckt und uns jeden Abend auf dem Balkon verwöhnt. Das Apartment hat eine wirklich besondere Atmosphäre.',
    apt: 'Ludwig Maxvorstadt',
    aptId: 'maxvorstadt',
    platform: 'Direktbuchung',
    color: '#c9b996'
  },
];

/* ══════════════════════════════════════════
   HELPERS
   ══════════════════════════════════════════ */

function getApartment(id) {
  return APARTMENTS.find(a => a.id === id) || APARTMENTS[0];
}

function getReviewsFor(aptId) {
  return REVIEWS.filter(r => r.aptId === aptId);
}

function renderStars(rating) {
  const full = Math.floor(rating);
  return '★'.repeat(full) + (rating % 1 >= 0.5 ? '½' : '') ;
}

function icon(key, size) {
  const s = size || 20;
  const svg = ICONS[key];
  if (!svg) return '';
  return svg.replace(/width="\d+"/, `width="${s}"`).replace(/height="\d+"/, `height="${s}"`);
}
