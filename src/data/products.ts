export type CategoryId =
  | 'brakes'
  | 'engine'
  | 'suspension'
  | 'filters'
  | 'batteries'
  | 'lighting'
  | 'exhaust'
  | 'wheels-tyres';

export interface VehicleCompatibility {
  make: string;
  model: string;
  years: string;
  yearFrom: number;
  yearTo: number;
  engine: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  oemRef: string;
  name: string;
  brand: string;
  category: CategoryId;
  price: number;
  wasPrice?: number;
  rating: number;
  reviewsCount: number;
  stockCount: number;
  stockLabel: string;
  deliveryEstimate: string;
  warranty: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  visualVariant: 'photo' | 'battery-cad' | 'lighting-cad';
  compatibility: VehicleCompatibility[];
  specs: ProductSpec[];
  bestSeller?: boolean;
  featuredPerformance?: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  tagline: string;
  partCount: number;
  startingPrice: number;
  image: string;
  imageAlt: string;
}

export interface BrandInfo {
  id: string;
  name: string;
  country: string;
  founded: string;
  specialty: string;
  warrantyNote: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  vehicle: string;
  outcome: string;
}

export const GENERATED_IMAGES = {
  heroWorkshop: '/src/assets/images/hero_apex_garage_1797272816328.jpg',
  brakeKit: '/src/assets/images/studio_brake_kit_1797272815661.jpg',
  wornBrake: '/src/assets/images/studio_worn_brake_1797272817304.jpg',
  engineService: '/src/assets/images/studio_engine_service_1797272818285.jpg',
  suspensionKit: '/src/assets/images/studio_suspension_kit_1797272817427.jpg',
  wheelExhaust: '/src/assets/images/studio_wheel_exhaust_1797272817164.jpg',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'brakes',
    name: 'Brakes',
    tagline: 'OEM Pads, High-Carbon Discs & 6-Piston Kits',
    partCount: 7,
    startingPrice: 34.99,
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Slotted performance brake disc and red 6-piston caliper',
  },
  {
    id: 'engine',
    name: 'Engine',
    tagline: 'Spark Plugs, Timing Kits, Coils & Sensors',
    partCount: 5,
    startingPrice: 54.99,
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'Performance engine ignition and service hardware',
  },
  {
    id: 'suspension',
    name: 'Suspension',
    tagline: 'Monotube Dampers, Coilovers & Control Arms',
    partCount: 4,
    startingPrice: 94.0,
    image: GENERATED_IMAGES.suspensionKit,
    imageAlt: 'Inverted monotube performance coilover damper with red coil spring',
  },
  {
    id: 'filters',
    name: 'Filters',
    tagline: 'Oil, High-Flow Induction & Carbon Cabin Filters',
    partCount: 3,
    startingPrice: 12.49,
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'Pleated high-flow induction air filter and spin-on oil filter',
  },
  {
    id: 'batteries',
    name: 'Batteries',
    tagline: 'AGM Start-Stop & High-Cranking Lithium Packs',
    partCount: 2,
    startingPrice: 119.99,
    image: GENERATED_IMAGES.heroWorkshop,
    imageAlt: 'High-cranking automotive AGM start-stop battery unit',
  },
  {
    id: 'lighting',
    name: 'Lighting',
    tagline: 'D1S Xenon Burners & ECE Road-Legal LED Upgrades',
    partCount: 2,
    startingPrice: 36.99,
    image: GENERATED_IMAGES.heroWorkshop,
    imageAlt: 'Precision road-legal automotive LED and HID headlamp bulbs',
  },
  {
    id: 'exhaust',
    name: 'Exhaust',
    tagline: 'Valved Cat-Backs, Downpipes & Titanium Tips',
    partCount: 3,
    startingPrice: 289.0,
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Brushed stainless exhaust muffler with burnt titanium tailpipe',
  },
  {
    id: 'wheels-tyres',
    name: 'Wheels & Tyres',
    tagline: 'Forged Motorsport Alloys & UHP Road Tyres',
    partCount: 2,
    startingPrice: 174.99,
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Forged gunmetal motorsport alloy wheel and Michelin Pilot Sport tyre',
  },
];

export const BRANDS: BrandInfo[] = [
  {
    id: 'brembo',
    name: 'Brembo',
    country: 'Italy',
    founded: '1961',
    specialty: 'Braking Systems & Forged Calipers',
    warrantyNote: '2-Year / 24,000-Mile Manufacturer Warranty',
    description:
      'Official UK stockist for Brembo OEM UV-coated discs, Xtra drilled rotors, and GT big brake kits.',
  },
  {
    id: 'bosch',
    name: 'Bosch',
    country: 'Germany',
    founded: '1886',
    specialty: 'Filtration, Ignition, Batteries & Sensors',
    warrantyNote: '2-Year Unlimited Mileage Warranty',
    description:
      'Precision German OE service components, AGM S5 batteries, AeroTwin blades, and MAF telemetry sensors.',
  },
  {
    id: 'ngk',
    name: 'NGK',
    country: 'Japan',
    founded: '1936',
    specialty: 'Laser Iridium Spark Plugs & Ignition Coils',
    warrantyNote: '2-Year Ignition Performance Guarantee',
    description:
      'Factory OE ignition supplier for BMW M, VW GTI/R, Porsche, and high-compression Japanese turbo platforms.',
  },
  {
    id: 'bilstein',
    name: 'Bilstein',
    country: 'Germany',
    founded: '1873',
    specialty: 'Gas-Pressure Monotube Shocks & Coilovers',
    warrantyNote: '2-Year / Lifetime Original Owner Coverage',
    description:
      'Nürburgring-tested B4 OE replacements, B6/B8 sports dampers, and B16 PSS10 ride-height coilover kits.',
  },
  {
    id: 'yuasa',
    name: 'Yuasa',
    country: 'UK / Japan',
    founded: '1918',
    specialty: 'YBX5000 Silver & YBX9000 AGM Batteries',
    warrantyNote: '5-Year UK Warranty',
    description:
      'Engineered in Ebbw Vale & Kyoto for high-cycle UK winter starts and modern regenerative stop-start vehicles.',
  },
  {
    id: 'kn',
    name: 'K&N',
    country: 'USA',
    founded: '1969',
    specialty: 'High-Flow Washable Air Filters & Intakes',
    warrantyNote: '10-Year / Million-Mile Limited Warranty',
    description:
      'Oiled cotton gauze panel filters and Typhoon cold-air induction systems built for unrestricted throttle response.',
  },
  {
    id: 'akrapovic',
    name: 'Akrapovic',
    country: 'Slovenia',
    founded: '1990',
    specialty: 'Titanium & Stainless Valved Exhaust Systems',
    warrantyNote: '2-Year ECE Type-Approved Warranty',
    description:
      'EC/ECE type-approved lightweight Slip-On Line titanium systems with carbon tailpipes and zero drone.',
  },
  {
    id: 'michelin',
    name: 'Michelin',
    country: 'France',
    founded: '1889',
    specialty: 'Pilot Sport 5 & Cup 2 Ultra-High-Performance Tyres',
    warrantyNote: 'EU Grade A Wet Grip & Rim Protection',
    description:
      'Dual-compound road and trackday rubber trusted by Aston Martin, BMW M, and Porsche GT divisions.',
  },
];

export const VEHICLE_MAKES: Record<string, { models: string[]; engines: string[] }> = {
  BMW: {
    models: ['3 Series (F30/G20)', 'M2 / M3 / M4 (F80/G80)', '1 Series (F20/F40)', '5 Series (G30)'],
    engines: ['2.0d B47 (190 bhp)', '2.0T B48 (258 bhp)', '3.0T B58 (374 bhp)', '3.0 Twin-Turbo S58 (510 bhp)'],
  },
  Volkswagen: {
    models: ['Golf GTI / R (Mk7/Mk8)', 'Polo GTI (AW)', 'Tiguan R-Line', 'Passat (B8)'],
    engines: ['1.5 TSI EVO (150 bhp)', '2.0 TSI EA888 (245 bhp)', '2.0 TSI R (320 bhp)', '2.0 TDI (150 bhp)'],
  },
  Audi: {
    models: ['A3 / S3 / RS3 (8V/8Y)', 'A4 / S4 (B9)', 'TT / TTRS (8S)', 'Q5 (FY)'],
    engines: ['2.0 TFSI (204 bhp)', '2.0 TFSI Quattro (310 bhp)', '2.5 TFSI 5-Cyl (400 bhp)', '2.0 TDI (190 bhp)'],
  },
  Ford: {
    models: ['Fiesta ST (Mk8)', 'Focus ST / RS (Mk3/Mk4)', 'Mustang GT (S550)', 'Puma ST'],
    engines: ['1.5 EcoBoost 3-Cyl (200 bhp)', '2.3 EcoBoost (280 bhp)', '2.3 EcoBoost RS (350 bhp)', '5.0 V8 Coyote (450 bhp)'],
  },
  'Mercedes-Benz': {
    models: ['A-Class / A45 AMG (W177)', 'C-Class / C63 (W205)', 'E-Class (W213)'],
    engines: ['2.0T M139 AMG (421 bhp)', '2.0d OM654 (194 bhp)', '4.0 V8 Biturbo (510 bhp)'],
  },
  Porsche: {
    models: ['911 Carrera / GT3 (991/992)', '718 Cayman / Boxster GTS', 'Macan S / GTS'],
    engines: ['3.0 Twin-Turbo Flat-6 (385 bhp)', '4.0 NA Flat-6 (400 bhp)', '2.9 V6 Twin-Turbo (440 bhp)'],
  },
};

export const PRODUCTS: Product[] = [
  {
    id: 'brembo-p06088-pads',
    sku: 'BRM-P06088-FR',
    oemRef: '34116859066',
    name: 'Brembo Prime Ceramic Front Brake Pads (Set of 4)',
    brand: 'Brembo',
    category: 'brakes',
    price: 64.99,
    wasPrice: 79.99,
    rating: 4.9,
    reviewsCount: 312,
    stockCount: 14,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Next-Day UK Delivery (Free over £75)',
    warranty: '2-Year / 24,000-Mile Warranty',
    shortDescription: 'Low-dust ECE-R90 ceramic compound with acoustic wear sensors and anti-squeal shims.',
    description:
      'Engineered to OE specification for rapid cold bite and quiet daily operation without heavy wheel dust. Includes genuine chamfered friction blocks, multi-layer damping shims, and new caliper carrier bolts.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Brembo ceramic front brake pads and precision rotor assembly',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2015–2024', yearFrom: 2015, yearTo: 2024, engine: '2.0T B48 / 3.0T B58' },
      { make: 'BMW', model: '1 Series (F20/F40)', years: '2015–2024', yearFrom: 2015, yearTo: 2024, engine: '2.0d B47 / M135i' },
      { make: 'Audi', model: 'A4 / S4 (B9)', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: '2.0 TFSI' },
    ],
    specs: [
      { label: 'Axle Position', value: 'Front Axle (Left & Right)' },
      { label: 'Homologation', value: 'ECE-R90 Approved' },
      { label: 'Dimensions', value: '155.1 × 63.4 × 20.3 mm' },
      { label: 'Wear Indicator', value: 'Prepared for Acoustic / Electronic Sensor' },
    ],
    bestSeller: true,
  },
  {
    id: 'brembo-gt-6pot-kit',
    sku: 'BRM-1N18001A',
    oemRef: 'GT-365X34-R',
    name: 'Brembo GT 6-Piston Monoblock Big Brake Kit (365mm)',
    brand: 'Brembo',
    category: 'brakes',
    price: 1249.0,
    wasPrice: 1450.0,
    rating: 5.0,
    reviewsCount: 68,
    stockCount: 2,
    stockLabel: 'Only 2 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day Insured Courier',
    warranty: '2-Year Motorsport Hardware Warranty',
    shortDescription: 'Cast monoblock 6-piston red calipers with 2-piece floating slotted 365mm discs and braided lines.',
    description:
      'Designed for fast-road and UK trackday abuse. Two-piece billet aluminium bells isolate thermal expansion from the hub while directionally vented slotted iron rings clear pad gases under heavy braking.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Brembo GT 6-piston red brake caliper and slotted rotor disc',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: 'M2 / M3 / M4 (F80/G80)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '3.0 Twin-Turbo S58' },
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI EA888' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '2.0 TFSI / 2.5 TFSI' },
    ],
    specs: [
      { label: 'Caliper Architecture', value: '6-Piston Monoblock Radial Mount' },
      { label: 'Rotor Diameter', value: '365 mm × 34 mm Floating 2-Piece' },
      { label: 'Brake Lines', value: 'Goodridge Stainless Braided Included' },
      { label: 'Min Wheel Clearance', value: '18" Motorsport Alloy' },
    ],
    featuredPerformance: true,
    bestSeller: true,
  },
  {
    id: 'brembo-xtra-340-discs',
    sku: 'BRM-09C3981X',
    oemRef: '34106797603',
    name: 'Brembo Xtra UV-Coated Drilled Front Brake Discs (Pair)',
    brand: 'Brembo',
    category: 'brakes',
    price: 168.0,
    wasPrice: 196.0,
    rating: 4.8,
    reviewsCount: 184,
    stockCount: 5,
    stockLabel: 'Only 5 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year Anti-Warp & Corrosion Warranty',
    shortDescription: 'High-carbon cross-drilled 340mm front rotors with UV anti-corrosion hat coating.',
    description:
      'High-carbon metallurgy eliminates brake judder under repeated motorway decelerations, while calibrated cooling holes shed water film instantly in wet British weather.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Brembo Xtra cross-drilled high-carbon brake discs pair',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2013–2024', yearFrom: 2013, yearTo: 2024, engine: '2.0T B48 / 3.0T B58' },
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI EA888' },
    ],
    specs: [
      { label: 'Diameter', value: '340 mm Vented' },
      { label: 'Thickness', value: '30 mm (Min 28.4 mm)' },
      { label: 'Surface Finish', value: 'UV Anti-Corrosion Coated Bell' },
      { label: 'Pack Quantity', value: '2 Discs (Matched Pair)' },
    ],
  },
  {
    id: 'ebc-yellowstuff-rear',
    sku: 'EBC-DP42130R',
    oemRef: '5Q0698451N',
    name: 'EBC Yellowstuff Fast-Road Rear Brake Pads',
    brand: 'Brembo',
    category: 'brakes',
    price: 89.5,
    wasPrice: 104.0,
    rating: 4.7,
    reviewsCount: 97,
    stockCount: 9,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year Friction Warranty',
    shortDescription: 'Aramid fibre compound rated to 900°C with strong cold friction for UK B-roads.',
    description:
      'Zero warm-up lag from cold on morning commutes yet holds consistent pedal bite through spirited B-road driving and track sessions.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Fast-road rear brake pad set',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2024', yearFrom: 2014, yearTo: 2024, engine: '2.0 TSI EA888' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2015–2024', yearFrom: 2015, yearTo: 2024, engine: '2.0 TFSI Quattro' },
      { make: 'Ford', model: 'Focus ST / RS (Mk3/Mk4)', years: '2015–2023', yearFrom: 2015, yearTo: 2023, engine: '2.3 EcoBoost' },
    ],
    specs: [
      { label: 'Friction Rating', value: 'GG (0.48 Mu Nominal)' },
      { label: 'Max Temperature', value: '900°C Fade Resistance' },
      { label: 'Axle Position', value: 'Rear Axle' },
      { label: 'Approval', value: 'ECE-R90 Road Legal' },
    ],
  },
  {
    id: 'goodridge-braided-lines',
    sku: 'GDR-SBW0905-4',
    oemRef: '34306855920',
    name: 'Goodridge Stainless Braided Brake Hose Kit (4-Line)',
    brand: 'Brembo',
    category: 'brakes',
    price: 78.99,
    rating: 4.9,
    reviewsCount: 141,
    stockCount: 11,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: 'Lifetime Manufacturer Warranty',
    shortDescription: 'PTFE inner bore with stainless steel overbraid and zinc-plated fittings.',
    description:
      'Eliminates rubber hose expansion under pressure, transforming a spongy pedal into firm, progressive modulation. MOT compliant with clear PVC abrasion jacket.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Stainless braided performance brake line kit',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2012–2024', yearFrom: 2012, yearTo: 2024, engine: 'All Engines' },
      { make: 'Ford', model: 'Fiesta ST (Mk8)', years: '2018–2024', yearFrom: 2018, yearTo: 2024, engine: '1.5 EcoBoost' },
    ],
    specs: [
      { label: 'Hose Core', value: 'PTFE Extruded Liner' },
      { label: 'Burst Pressure', value: '1,200 Bar Tested' },
      { label: 'Kit Contents', value: '2 Front + 2 Rear Lines + Crush Washers' },
      { label: 'Finish', value: 'Carbon Black PVC Sleeve' },
    ],
  },
  {
    id: 'motul-rbf600-fluid',
    sku: 'MTL-100949-2L',
    oemRef: 'DOT4-RBF600',
    name: 'Motul RBF 600 Factory Line Brake Fluid (2 × 500ml)',
    brand: 'Brembo',
    category: 'brakes',
    price: 34.99,
    wasPrice: 41.0,
    rating: 4.9,
    reviewsCount: 229,
    stockCount: 22,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Next-Day UK Delivery (£5.99 or free over £75)',
    warranty: 'Sealed Nitrogen-Packed Bottle Guarantee',
    shortDescription: '100% synthetic DOT 4 racing brake fluid with 312°C dry boiling point.',
    description:
      'Exceeds standard DOT 4 and DOT 5.1 thermal thresholds to prevent vapour lock during heavy towing, alpine descents, or circuit lapping.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'High-boiling-point performance brake fluid service kit',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: 'All Models', years: '2005–2026', yearFrom: 2005, yearTo: 2026, engine: 'All Engines' },
      { make: 'Volkswagen', model: 'All Models', years: '2005–2026', yearFrom: 2005, yearTo: 2026, engine: 'All Engines' },
      { make: 'Porsche', model: 'All Models', years: '2005–2026', yearFrom: 2005, yearTo: 2026, engine: 'All Engines' },
    ],
    specs: [
      { label: 'Dry Boiling Point', value: '312°C (594°F)' },
      { label: 'Wet Boiling Point', value: '205°C (401°F)' },
      { label: 'Standard', value: 'FMVSS 116 DOT 4' },
      { label: 'Volume', value: '1,000 ml Total (2 × 500 ml)' },
    ],
  },
  {
    id: 'bosch-oil-filter-p7159',
    sku: 'BSH-F026407159',
    oemRef: '11428575211',
    name: 'Bosch P7159 OE Synthetic Oil Filter Cartridge',
    brand: 'Bosch',
    category: 'filters',
    price: 12.49,
    wasPrice: 15.99,
    rating: 4.9,
    reviewsCount: 418,
    stockCount: 46,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Next-Day UK Delivery (£5.99 or free over £75)',
    warranty: '2-Year / 18,000-Mile Service Interval Warranty',
    shortDescription: 'Multi-layer synthetic cellulose media with Viton O-ring seal for long-life oil intervals.',
    description:
      'Manufactured to German OE tolerances with resin-impregnated micro-glass pleats that trap particles down to 10 microns without restricting cold-start oil pressure.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'Bosch oil filter and engine filtration service components',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '2.0d B47 / 2.0T B48' },
      { make: 'BMW', model: '1 Series (F20/F40)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '2.0d B47 / 2.0T B48' },
      { make: 'Mercedes-Benz', model: 'C-Class / C63 (W205)', years: '2016–2023', yearFrom: 2016, yearTo: 2023, engine: '2.0d OM654' },
    ],
    specs: [
      { label: 'Filter Type', value: 'Eco Cartridge + Sump Washer' },
      { label: 'Filtration Rating', value: '10 Microns (99.4% Efficiency)' },
      { label: 'Height', value: '134 mm' },
      { label: 'Seals Included', value: 'Fluorocarbon Viton O-Ring + Drain Washer' },
    ],
    bestSeller: true,
  },
  {
    id: 'kn-typhoon-intake-ea888',
    sku: 'KN-333005-IND',
    oemRef: '5Q0129620B',
    name: 'K&N High-Flow Conical Air Filter & Cold Intake Kit',
    brand: 'K&N',
    category: 'filters',
    price: 214.99,
    wasPrice: 249.0,
    rating: 4.8,
    reviewsCount: 163,
    stockCount: 4,
    stockLabel: 'Only 4 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '10-Year / Million-Mile Limited Warranty',
    shortDescription: 'Mandrel-bent intake tube with oiled cotton cone filter adding +11 bhp dyno-verified gain.',
    description:
      'Replaces the restrictive factory resonator box with a smooth mandrel-bent aluminium intake tract and oversized washable cotton gauze cone.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'K&N high-flow red pleated air intake filter',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI EA888' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '2.0 TFSI Quattro' },
    ],
    specs: [
      { label: 'Verified Gain', value: '+11.4 bhp / +14 Nm at 5,800 rpm' },
      { label: 'Filter Media', value: '4-Layer Oiled Cotton Gauze' },
      { label: 'Service Interval', value: 'Clean & Re-Oil Every 50,000 Miles' },
      { label: 'Heat Shield', value: 'Powder-Coated Aluminium Included' },
    ],
    bestSeller: true,
  },
  {
    id: 'bosch-activated-cabin-filter',
    sku: 'BSH-1987435542',
    oemRef: '5Q0819653',
    name: 'Bosch FILTER+ Activated Carbon Cabin Pollen Filter',
    brand: 'Bosch',
    category: 'filters',
    price: 21.99,
    rating: 4.8,
    reviewsCount: 145,
    stockCount: 31,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Next-Day UK Delivery (£5.99 or free over £75)',
    warranty: '2-Year Warranty',
    shortDescription: 'Anti-allergen bio-functional layer neutralises NOx, diesel soot, and pollen.',
    description:
      'Dual-stage activated coconut charcoal and antimicrobial fine-dust fleece blocks 99% of PM2.5 urban particulates and motorway exhaust odours.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'Bosch activated carbon cabin filter kit',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2013–2025', yearFrom: 2013, yearTo: 2025, engine: 'All Engines' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: 'All Engines' },
    ],
    specs: [
      { label: 'Media', value: 'Activated Carbon + Anti-Allergen Fleece' },
      { label: 'Dimensions', value: '254 × 235 × 32 mm' },
      { label: 'Recommended Change', value: 'Every 12 Months / 10,000 Miles' },
      { label: 'Fitment Time', value: '10 Mins (Glovebox Access)' },
    ],
  },
  {
    id: 'ngk-laser-iridium-plugs',
    sku: 'NGK-PLFER7A8EG-4',
    oemRef: '06K905601B',
    name: 'NGK Laser Iridium Spark Plugs (Set of 4)',
    brand: 'NGK',
    category: 'engine',
    price: 54.99,
    wasPrice: 66.0,
    rating: 4.9,
    reviewsCount: 274,
    stockCount: 19,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Next-Day UK Delivery (£5.99 or free over £75)',
    warranty: '2-Year / 30,000-Mile Ignition Warranty',
    shortDescription: '0.6mm laser-welded iridium centre electrode with platinum ground chip for turbo engines.',
    description:
      'OE-fitted to Golf R, S3, and Stage 1–2 tuned 2.0 TSI platforms. Prevents misfires under high boost pressure and ensures crisp cold-morning starts.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'NGK Laser Iridium spark plugs set',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI EA888' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '2.0 TFSI Quattro' },
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: '2.0T B48' },
    ],
    specs: [
      { label: 'Pre-Set Gap', value: '0.7 mm (Laser Checked)' },
      { label: 'Thread Size', value: 'M14 × 1.25 / 26.5 mm Reach' },
      { label: 'Spanner Size', value: '16 mm Bi-Hex' },
      { label: 'Heat Range', value: '7 (Performance Cold)' },
    ],
    bestSeller: true,
  },
  {
    id: 'ngk-redtop-coilpacks',
    sku: 'NGK-U5014-R4',
    oemRef: '06E905115G',
    name: 'NGK High-Output Ignition Coil Pack Kit (Set of 4)',
    brand: 'NGK',
    category: 'engine',
    price: 138.0,
    wasPrice: 162.0,
    rating: 4.9,
    reviewsCount: 118,
    stockCount: 6,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year Electrical Warranty',
    shortDescription: 'High-dielectric epoxy potted coils delivering +12% spark energy over tired OE units.',
    description:
      'Direct plug-and-play upgrade eliminating high-RPM hesitation and cylinder misfire codes on tuned direct-injection turbocharged engines.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'NGK ignition coil pack and spark plug service bundle',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2024', yearFrom: 2014, yearTo: 2024, engine: '2.0 TSI EA888' },
      { make: 'Audi', model: 'A4 / S4 (B9)', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: '2.0 TFSI' },
    ],
    specs: [
      { label: 'Output Voltage', value: '42,000 V Peak' },
      { label: 'Connector Pins', value: '4-Pin OE Weatherpack' },
      { label: 'Operating Temp', value: '-40°C to +150°C' },
      { label: 'Bundle', value: '4 Matched Coils' },
    ],
  },
  {
    id: 'bosch-timing-belt-kit',
    sku: 'BSH-1987946908',
    oemRef: '04L198119K',
    name: 'Bosch Timing Belt & Water Pump Service Kit',
    brand: 'Bosch',
    category: 'engine',
    price: 149.99,
    wasPrice: 179.99,
    rating: 4.8,
    reviewsCount: 89,
    stockCount: 8,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year / 60,000-Mile Engine Safety Warranty',
    shortDescription: 'Complete HSN timing belt, Litens tensioner, idler rollers, and cast impeller water pump.',
    description:
      'Everything required for a major 5-year / 60,000-mile cam belt service in one box, including stretch bolts and metal-impeller coolant pump.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'Bosch OEM engine service kit components',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2013–2022', yearFrom: 2013, yearTo: 2022, engine: '2.0 TDI' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2013–2022', yearFrom: 2013, yearTo: 2022, engine: '2.0 TDI' },
    ],
    specs: [
      { label: 'Tooth Count', value: '145 Teeth (25 mm Width)' },
      { label: 'Pump Impeller', value: 'Billet / Brass Composite' },
      { label: 'Pulleys Included', value: 'Tensioner + 2 Guide Rollers' },
      { label: 'Hardware', value: 'All Stretch Bolts & Gaskets' },
    ],
  },
  {
    id: 'bosch-maf-sensor',
    sku: 'BSH-0281006147',
    oemRef: '13628506408',
    name: 'Bosch Hot-Film Mass Air Flow (MAF) Sensor',
    brand: 'Bosch',
    category: 'engine',
    price: 96.5,
    rating: 4.7,
    reviewsCount: 54,
    stockCount: 7,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year Bosch OE Warranty',
    shortDescription: 'Genuine factory-calibrated hot-film airflow meter restoring MPG and throttle smoothness.',
    description:
      'Direct OE replacement from the original factory supplier. Fixes rough idle, black exhaust smoke, and limp-home boost cut caused by contaminated sensor elements.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'Bosch OEM mass air flow engine sensor',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2012–2021', yearFrom: 2012, yearTo: 2021, engine: '2.0d B47' },
      { make: 'BMW', model: '5 Series (G30)', years: '2016–2023', yearFrom: 2016, yearTo: 2023, engine: '2.0d B47' },
    ],
    specs: [
      { label: 'Housing Material', value: 'Glass-Reinforced Polyamide' },
      { label: 'Sensor Element', value: 'Digital HFM7 Micro-Chip' },
      { label: 'Connector', value: '4-Pin OE Plug' },
      { label: 'Calibration', value: 'Factory Flow-Bench Tested' },
    ],
  },
  {
    id: 'bilstein-b14-coilovers',
    sku: 'BIL-47251588',
    oemRef: 'B14-PSS-G7',
    name: 'Bilstein B14 PSS Height-Adjustable Coilover Kit',
    brand: 'Bilstein',
    category: 'suspension',
    price: 895.0,
    wasPrice: 1020.0,
    rating: 4.9,
    reviewsCount: 106,
    stockCount: 3,
    stockLabel: 'Only 3 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day Insured UK Courier',
    warranty: '2-Year TÜV & Bilstein Warranty',
    shortDescription: 'Inverted monotube gas-pressure dampers with Triple-C-Technology corrosion protection.',
    description:
      'Developed on the Nürburgring Nordschleife and tuned for fast UK B-roads. Provides 30–50mm ride-height adjustment on the car without sacrificing daily compliance.',
    image: GENERATED_IMAGES.suspensionKit,
    imageAlt: 'Bilstein inverted monotube coilover shock absorber with red coil spring',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI EA888' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '2.0 TFSI Quattro' },
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2013–2024', yearFrom: 2013, yearTo: 2024, engine: '2.0T B48 / 3.0T B58' },
    ],
    specs: [
      { label: 'Lowering Range', value: '30 mm – 50 mm Front & Rear' },
      { label: 'Damper Design', value: 'Gas-Pressure Inverted Monotube' },
      { label: 'Thread Coating', value: 'Triple-C Salt-Spray Protection' },
      { label: 'Certification', value: 'German TÜV Approved' },
    ],
    bestSeller: true,
    featuredPerformance: true,
  },
  {
    id: 'bilstein-b6-front-damper',
    sku: 'BIL-35229872',
    oemRef: '31316874368',
    name: 'Bilstein B6 Performance Front Monotube Strut (Single)',
    brand: 'Bilstein',
    category: 'suspension',
    price: 184.0,
    wasPrice: 215.0,
    rating: 4.8,
    reviewsCount: 73,
    stockCount: 8,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year Bilstein Warranty',
    shortDescription: 'Heavy-duty monotube damper designed to pair with standard-height OE springs.',
    description:
      'Ideal for drivers who want sharper turn-in and zero body-roll bounce over rough British A-roads without lowering ground clearance.',
    image: GENERATED_IMAGES.suspensionKit,
    imageAlt: 'Bilstein B6 performance monotube front damper',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2012–2023', yearFrom: 2012, yearTo: 2023, engine: 'All Non-Adaptive' },
      { make: 'Ford', model: 'Focus ST / RS (Mk3/Mk4)', years: '2015–2023', yearFrom: 2015, yearTo: 2023, engine: '2.3 EcoBoost' },
    ],
    specs: [
      { label: 'Mounting Type', value: 'Top Pin / Bottom Clamp' },
      { label: 'Valving', value: 'Digressive Monotube' },
      { label: 'Spring Match', value: 'Standard Ride-Height OE Springs' },
      { label: 'Position', value: 'Front Axle' },
    ],
  },
  {
    id: 'eibach-pro-kit-springs',
    sku: 'EIB-E101502102',
    oemRef: 'E10-20-031-01-22',
    name: 'Eibach Pro-Kit Progressive Lowering Springs (Set of 4)',
    brand: 'Bilstein',
    category: 'suspension',
    price: 189.99,
    wasPrice: 219.0,
    rating: 4.9,
    reviewsCount: 156,
    stockCount: 12,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '5-Year Eibach Spring Warranty',
    shortDescription: '25mm progressive drop lowering centre of gravity while keeping OE comfort over speed bumps.',
    description:
      'Cold-wound chrome-silicon alloy coils engineered to reduce arch gap, squat under acceleration, and nose-dive under heavy braking.',
    image: GENERATED_IMAGES.suspensionKit,
    imageAlt: 'Red progressive performance coilover springs',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Ford', model: 'Fiesta ST (Mk8)', years: '2018–2024', yearFrom: 2018, yearTo: 2024, engine: '1.5 EcoBoost' },
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI EA888' },
    ],
    specs: [
      { label: 'Front Drop', value: '25 mm' },
      { label: 'Rear Drop', value: '20–25 mm' },
      { label: 'Spring Rate', value: 'Progressive Chrome-Silicon' },
      { label: 'Approval', value: 'TÜV Certified' },
    ],
  },
  {
    id: 'lemforder-control-arm-pair',
    sku: 'LFD-3695401-PR',
    oemRef: '31126855741',
    name: 'OE Forged Aluminium Front Lower Control Arm Pair',
    brand: 'Bilstein',
    category: 'suspension',
    price: 156.0,
    rating: 4.8,
    reviewsCount: 62,
    stockCount: 7,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year / 30,000-Mile Chassis Warranty',
    shortDescription: 'Forged alloy wishbones with pre-pressed hydraulic hydro-bushings and ball joints.',
    description:
      'Restores tight steering feel and cures steering wheel shudder under braking caused by split hydro-bushings.',
    image: GENERATED_IMAGES.suspensionKit,
    imageAlt: 'Forged suspension control arm assembly',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2012–2023', yearFrom: 2012, yearTo: 2023, engine: 'All RWD / xDrive' },
      { make: 'BMW', model: '1 Series (F20/F40)', years: '2012–2019', yearFrom: 2012, yearTo: 2019, engine: 'All Engines' },
    ],
    specs: [
      { label: 'Material', value: 'Forged High-Strength Aluminium' },
      { label: 'Bushing', value: 'Pre-Installed Hydraulic Mount' },
      { label: 'Axle Side', value: 'Front Lower Left + Right' },
      { label: 'Hardware', value: 'Self-Locking Nuts Included' },
    ],
  },
  {
    id: 'yuasa-ybx9096-agm',
    sku: 'YUA-YBX9096-AGM',
    oemRef: '61217555719',
    name: 'Yuasa YBX9096 AGM Start-Stop Car Battery (12V 70Ah 760A)',
    brand: 'Yuasa',
    category: 'batteries',
    price: 149.99,
    wasPrice: 179.99,
    rating: 4.9,
    reviewsCount: 289,
    stockCount: 15,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Hazmat Courier',
    warranty: '5-Year UK Yuasa Warranty',
    shortDescription: '360,000-start AGM specification built for regenerative braking and winter reliability.',
    description:
      'Absorbed Glass Mat construction handles heavy parasitic loads from heated seats, dashcams, and stop-start telemetry. Fully charged and ready to fit out of the box.',
    image: GENERATED_IMAGES.heroWorkshop,
    imageAlt: 'Yuasa YBX9096 AGM 12V 70Ah start-stop battery',
    visualVariant: 'battery-cad',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2012–2024', yearFrom: 2012, yearTo: 2024, engine: 'All Start-Stop' },
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: '2.0 TSI / TDI' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2014–2025', yearFrom: 2014, yearTo: 2025, engine: 'All Start-Stop' },
    ],
    specs: [
      { label: 'Voltage / Capacity', value: '12V / 70 Ah' },
      { label: 'Cold Cranking (CCA)', value: '760 A EN' },
      { label: 'Case Size (096 AGM)', value: '278 × 175 × 190 mm' },
      { label: 'Layout / Terminal', value: '0 (Positive Right) / T1 Standard' },
    ],
    bestSeller: true,
  },
  {
    id: 'bosch-s5-a13-agm',
    sku: 'BSH-0092S5A130',
    oemRef: '000915105CE',
    name: 'Bosch S5 A13 Silver AGM Battery (12V 95Ah 850A)',
    brand: 'Bosch',
    category: 'batteries',
    price: 189.0,
    wasPrice: 218.0,
    rating: 4.8,
    reviewsCount: 134,
    stockCount: 9,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Hazmat Courier',
    warranty: '5-Year Bosch UK Warranty',
    shortDescription: 'Heavy-duty 019-frame 95Ah AGM battery for 6-cylinder, V8, and luxury executive vehicles.',
    description:
      'PowerFrame grid technology prevents plate corrosion and sustains 4× more charge-discharge cycles than conventional flooded lead-acid batteries.',
    image: GENERATED_IMAGES.heroWorkshop,
    imageAlt: 'Bosch S5 A13 95Ah AGM automotive battery',
    visualVariant: 'battery-cad',
    compatibility: [
      { make: 'BMW', model: '5 Series (G30)', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: 'All Engines' },
      { make: 'Mercedes-Benz', model: 'E-Class (W213)', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: 'All Engines' },
      { make: 'Porsche', model: 'Macan S / GTS', years: '2015–2024', yearFrom: 2015, yearTo: 2024, engine: '2.9 V6 Twin-Turbo' },
    ],
    specs: [
      { label: 'Voltage / Capacity', value: '12V / 95 Ah' },
      { label: 'Cold Cranking (CCA)', value: '850 A EN' },
      { label: 'Case Size (019 AGM)', value: '353 × 175 × 190 mm' },
      { label: 'Technology', value: 'Bosch PowerFrame AGM' },
    ],
  },
  {
    id: 'osram-nightbreaker-d1s',
    sku: 'OSR-66140XNL-2',
    oemRef: 'N10721805',
    name: 'Osram Night Breaker Laser D1S Xenon Bulbs (Twin Pack)',
    brand: 'Bosch',
    category: 'lighting',
    price: 112.0,
    wasPrice: 134.0,
    rating: 4.9,
    reviewsCount: 192,
    stockCount: 11,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '4-Year ECE Road-Legal Warranty',
    shortDescription: 'Up to +200% brighter road illumination and 250m beam reach, full MOT/ECE-R99 compliant.',
    description:
      'German-made xenon arc burners delivering crisp 4,500K natural daylight clarity through wet UK country lanes without blinding oncoming drivers.',
    image: GENERATED_IMAGES.heroWorkshop,
    imageAlt: 'D1S Xenon laser headlamp bulbs twin pack',
    visualVariant: 'lighting-cad',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2012–2018', yearFrom: 2012, yearTo: 2018, engine: 'Bi-Xenon Headlamps' },
      { make: 'Audi', model: 'A4 / S4 (B9)', years: '2015–2020', yearFrom: 2015, yearTo: 2020, engine: 'Xenon Plus' },
      { make: 'Porsche', model: '911 Carrera / GT3 (991/992)', years: '2012–2020', yearFrom: 2012, yearTo: 2020, engine: 'PDLS Xenon' },
    ],
    specs: [
      { label: 'Fitting', value: 'D1S (PK32d-2)' },
      { label: 'Power', value: '35 W / 85 V' },
      { label: 'Colour Temp', value: '4,500 K High-Contrast White' },
      { label: 'Approval', value: 'ECE-R99 UK MOT Legal' },
    ],
  },
  {
    id: 'philips-ultinon-pro6000-h7',
    sku: 'PHL-11972U6000',
    oemRef: 'H7-ECE-LED',
    name: 'Philips Ultinon Pro6000 Boost H7 LED Headlight Bulbs',
    brand: 'Bosch',
    category: 'lighting',
    price: 89.99,
    wasPrice: 105.0,
    rating: 4.8,
    reviewsCount: 114,
    stockCount: 16,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '3-Year Philips Warranty',
    shortDescription: '5,800K pure white SafeBeam LED projector upgrade with compact copper heatsink.',
    description:
      'Replicates exact halogen filament geometry for a razor-sharp beam cut-off line with zero scatter glare and +300% perceived brightness.',
    image: GENERATED_IMAGES.heroWorkshop,
    imageAlt: 'Philips H7 LED headlight upgrade bulbs',
    visualVariant: 'lighting-cad',
    compatibility: [
      { make: 'Volkswagen', model: 'Polo GTI (AW)', years: '2018–2024', yearFrom: 2018, yearTo: 2024, engine: 'Halogen Reflector' },
      { make: 'Ford', model: 'Fiesta ST (Mk8)', years: '2018–2023', yearFrom: 2018, yearTo: 2023, engine: 'H7 Dipped Beam' },
    ],
    specs: [
      { label: 'Base', value: 'H7 (PX26d)' },
      { label: 'Colour Temp', value: '5,800 K Cool White' },
      { label: 'Lifespan', value: '3,000+ Hours Active AirCool' },
      { label: 'Pack', value: '2 Bulbs (Left & Right)' },
    ],
  },
  {
    id: 'akrapovic-slip-on-m3',
    sku: 'AKR-SBM34003H',
    oemRef: 'M-BM/T/15H',
    name: 'Akrapovic Evolution Titanium Slip-On Exhaust System',
    brand: 'Akrapovic',
    category: 'exhaust',
    price: 2890.0,
    wasPrice: 3190.0,
    rating: 5.0,
    reviewsCount: 41,
    stockCount: 2,
    stockLabel: 'Only 2 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Pallet / Insured Courier',
    warranty: '2-Year ECE Type-Approved Warranty',
    shortDescription: 'Grade-5 titanium valved rear silencer saving 9.4 kg with hand-laid carbon tailpipes.',
    description:
      'Constructed entirely from ultra-thin titanium alloy with integrated acoustic exhaust valves. Retains factory drive-mode valve control and meets strict UK/ECE noise limits.',
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Titanium performance exhaust muffler and tailpipe assembly',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: 'M2 / M3 / M4 (F80/G80)', years: '2021–2026', yearFrom: 2021, yearTo: 2026, engine: '3.0 Twin-Turbo S58' },
    ],
    specs: [
      { label: 'Weight Saving', value: '-9.4 kg vs Factory Stainless' },
      { label: 'Power / Torque', value: '+8.2 kW / +14.8 Nm' },
      { label: 'Tailpipes', value: '4 × 115 mm Carbon-Titanium' },
      { label: 'Homologation', value: 'ECE Type-Approved (OPF Compatible)' },
    ],
    featuredPerformance: true,
  },
  {
    id: 'milltek-catback-golf-r',
    sku: 'MLK-SSXVW624',
    oemRef: 'G8R-VALVED-CB',
    name: 'Milltek Sport Valved Cat-Back Exhaust (Brushed Titanium Tips)',
    brand: 'Akrapovic',
    category: 'exhaust',
    price: 1185.0,
    wasPrice: 1320.0,
    rating: 4.9,
    reviewsCount: 83,
    stockCount: 4,
    stockLabel: 'Only 4 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: 'Lifetime Anti-Corrosion Warranty (1st Owner)',
    shortDescription: 'UK-built 304L aircraft-grade stainless 76mm mandrel-bent cat-back with quad burnt titanium tips.',
    description:
      'Hand-TIG welded in Derbyshire using 76.2mm pipework for minimal backpressure and deep, drone-free acoustics at motorway cruising speeds.',
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Stainless performance exhaust muffler with burnt titanium tip',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2020–2026', yearFrom: 2020, yearTo: 2026, engine: '2.0 TSI R (320 bhp)' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2021–2026', yearFrom: 2021, yearTo: 2026, engine: '2.0 TFSI Quattro' },
    ],
    specs: [
      { label: 'Pipe Diameter', value: '76.2 mm (3.00") Mandrel-Bent' },
      { label: 'Material', value: '304L Aircraft Stainless Steel' },
      { label: 'Valves', value: 'Retains OE Electronic Valve Motors' },
      { label: 'Manufactured', value: 'Derbyshire, United Kingdom' },
    ],
  },
  {
    id: 'scorpion-sports-cat-downpipe',
    sku: 'SCP-SFDC091',
    oemRef: '200CELL-DP-ST',
    name: '200-Cell High-Flow Sports Cat Downpipe (Stainless)',
    brand: 'Akrapovic',
    category: 'exhaust',
    price: 495.0,
    wasPrice: 549.0,
    rating: 4.8,
    reviewsCount: 47,
    stockCount: 5,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: 'Lifetime Pipework Warranty',
    shortDescription: '200-CPSI metallic substrate catalyst reducing turbo spool threshold by 350 rpm.',
    description:
      'CNC-machined V-band flanges and braided flexi section deliver crisp turbo spool and Stage 2 calibration readiness while passing UK emissions checks.',
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Stainless high-flow exhaust downpipe assembly',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Ford', model: 'Focus ST / RS (Mk3/Mk4)', years: '2019–2024', yearFrom: 2019, yearTo: 2024, engine: '2.3 EcoBoost' },
      { make: 'Ford', model: 'Fiesta ST (Mk8)', years: '2018–2024', yearFrom: 2018, yearTo: 2024, engine: '1.5 EcoBoost' },
    ],
    specs: [
      { label: 'Catalyst Cell Count', value: '200 CPSI Euro-6 Metallic Core' },
      { label: 'Tube Gauge', value: '1.5 mm Thin-Wall T304' },
      { label: 'Flange', value: 'CNC Billet Stainless V-Band' },
      { label: 'O2 Bosses', value: 'Dual OE Lambda Ports' },
    ],
  },
  {
    id: 'michelin-pilot-sport-5',
    sku: 'MCH-PS5-2353519',
    oemRef: '235-35-ZR19-91Y',
    name: 'Michelin Pilot Sport 5 UHP Tyre (235/35 ZR19 91Y XL)',
    brand: 'Michelin',
    category: 'wheels-tyres',
    price: 174.99,
    wasPrice: 199.0,
    rating: 4.9,
    reviewsCount: 342,
    stockCount: 24,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day Courier (2+ Tyres)',
    warranty: 'EU Grade A Wet Grip · Premium Touch Sidewall',
    shortDescription: 'MaxTouch construction with Dual Sport tread pattern for wet British B-roads and longevity.',
    description:
      'Rated A for wet braking on UK labels, combining large longitudinal grooves for standing-water evacuation with rigid outer shoulder blocks for crisp turn-in.',
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Michelin Pilot Sport ultra-high performance tyre and forged wheel',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2026', yearFrom: 2014, yearTo: 2026, engine: '19" Pretoria / Estoril Wheels' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2015–2026', yearFrom: 2015, yearTo: 2026, engine: '19" Rotor / Performance' },
      { make: 'Ford', model: 'Focus ST / RS (Mk3/Mk4)', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: '19" Forged' },
    ],
    specs: [
      { label: 'Tyre Size', value: '235/35 ZR19 (91Y) XL' },
      { label: 'Wet Grip / Fuel', value: 'Class A Wet / Class C Fuel' },
      { label: 'Noise Rating', value: '72 dB External Rolling Noise' },
      { label: 'Sidewall', value: 'Velvet-Effect Rim Protector' },
    ],
    bestSeller: true,
  },
  {
    id: 'apex-forged-19-wheel',
    sku: 'APX-FG10-1985-5112',
    oemRef: '19X85-ET45-5X112',
    name: 'Forged 10-Spoke Satin Gunmetal Motorsport Wheel (19×8.5J)',
    brand: 'Michelin',
    category: 'wheels-tyres',
    price: 445.0,
    wasPrice: 495.0,
    rating: 4.9,
    reviewsCount: 58,
    stockCount: 8,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day Insured UK Delivery',
    warranty: 'Lifetime Structural Warranty (JWL/VIA)',
    shortDescription: 'Flow-forged monoblock wheel at 8.7 kg per corner with big-brake caliper clearance.',
    description:
      'Cuts 3.2 kg of unsprung rotational mass per corner versus cast OE alloys, sharpening suspension compliance, acceleration, and braking response.',
    image: GENERATED_IMAGES.wheelExhaust,
    imageAlt: 'Forged 10-spoke satin gunmetal alloy wheel',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', years: '2014–2026', yearFrom: 2014, yearTo: 2026, engine: '5×112 PCD ET45' },
      { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', years: '2014–2026', yearFrom: 2014, yearTo: 2026, engine: '5×112 PCD ET45' },
      { make: 'Mercedes-Benz', model: 'A-Class / A45 AMG (W177)', years: '2018–2026', yearFrom: 2018, yearTo: 2026, engine: '5×112 PCD' },
    ],
    specs: [
      { label: 'Dimensions', value: '19 × 8.5J ET45' },
      { label: 'Bolt Pattern (PCD)', value: '5 × 112 / 66.6 mm Hub' },
      { label: 'Single Wheel Mass', value: '8.7 kg (Forged)' },
      { label: 'Load Rating', value: '720 kg Per Corner (VIA Tested)' },
    ],
  },
  {
    id: 'bmw-b58-spark-kit',
    sku: 'NGK-94201-6',
    oemRef: '12120040551',
    name: 'NGK Laser Iridium B58 6-Cylinder Spark Plug Kit (Set of 6)',
    brand: 'NGK',
    category: 'engine',
    price: 84.99,
    wasPrice: 98.0,
    rating: 5.0,
    reviewsCount: 91,
    stockCount: 10,
    stockLabel: 'In stock · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year / 30,000-Mile Warranty',
    shortDescription: 'Complete 6-plug OE replacement kit for BMW B58 3.0L inline-6 turbo engines.',
    description:
      'Factory OE heat-range plugs pre-gapped for M140i, M240i, 340i, and M340i platforms. Essential 30,000-mile preventative ignition refresh.',
    image: GENERATED_IMAGES.engineService,
    imageAlt: 'NGK 6-cylinder spark plug service pack',
    visualVariant: 'photo',
    compatibility: [
      { make: 'BMW', model: '3 Series (F30/G20)', years: '2015–2025', yearFrom: 2015, yearTo: 2025, engine: '3.0T B58' },
      { make: 'BMW', model: '1 Series (F20/F40)', years: '2016–2019', yearFrom: 2016, yearTo: 2019, engine: '3.0T B58' },
    ],
    specs: [
      { label: 'Pack Quantity', value: '6 Matched Plugs' },
      { label: 'Torque Spec', value: '23 Nm Dry Thread' },
      { label: 'Socket Required', value: '14 mm Thin-Wall 12-Point' },
      { label: 'Electrode', value: 'Laser Iridium / Platinum Ground' },
    ],
  },
  {
    id: 'brembo-porsche-rear-discs',
    sku: 'BRM-09C88111',
    oemRef: '99135240102',
    name: 'Brembo High-Carbon Drilled Rear Brake Discs (Pair)',
    brand: 'Brembo',
    category: 'brakes',
    price: 238.0,
    wasPrice: 274.0,
    rating: 4.9,
    reviewsCount: 44,
    stockCount: 3,
    stockLabel: 'Only 3 left · Order by 4pm for tomorrow',
    deliveryEstimate: 'Free Next-Day UK Delivery',
    warranty: '2-Year Anti-Warp Warranty',
    shortDescription: '330mm cross-drilled high-carbon vented rear discs engineered for Porsche 911 & 718.',
    description:
      'OEM-foundry Brembo discs delivering identical metallurgy, pillar vane cooling geometry, and cross-drilled pattern to main dealer replacements at 40% less cost.',
    image: GENERATED_IMAGES.brakeKit,
    imageAlt: 'Brembo cross-drilled rear brake rotors',
    visualVariant: 'photo',
    compatibility: [
      { make: 'Porsche', model: '911 Carrera / GT3 (991/992)', years: '2012–2024', yearFrom: 2012, yearTo: 2024, engine: '3.0 Twin-Turbo Flat-6' },
      { make: 'Porsche', model: '718 Cayman / Boxster GTS', years: '2016–2024', yearFrom: 2016, yearTo: 2024, engine: '4.0 NA Flat-6' },
    ],
    specs: [
      { label: 'Rotor Diameter', value: '330 mm × 28 mm Vented' },
      { label: 'Centre Bore', value: '98 mm' },
      { label: 'Coating', value: 'UV Silver Geomet Corrosion Shield' },
      { label: 'Pair Weight', value: '17.6 kg' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Ordered Brembo Xtra discs and Yellowstuff pads at 3:40pm on a Tuesday—DPD had them on my driveway in Surrey before 10am Wednesday. Everything bolted straight onto my F30 340i with zero guesswork.',
    author: 'Callum Henderson',
    role: 'BMW F30 340i Owner · Guildford',
    vehicle: '2017 BMW 340i M Sport',
    outcome: 'Saved £290 vs main dealer quote',
  },
  {
    id: 't2',
    quote:
      'Our independent VAG workshop switched to Apex Auto Parts for Bosch service kits and Bilstein dampers. Their reg-plate fitment lookup catches mid-year brake disc diameter changes that most factors miss.',
    author: 'Gareth Pritchard',
    role: 'Lead Technician · Pritchard Motorsport, Cheltenham',
    vehicle: 'Trade Account · 40+ Installs/Month',
    outcome: 'Zero wrong-part returns in 14 months',
  },
  {
    id: 't3',
    quote:
      'Booked my Mk8 Golf R in for Bilstein B14 coilovers and 4-wheel laser alignment at their Milton Keynes bay. Corner weights were dialled in on the spot and the B-road composure is night and day.',
    author: 'Priya Patel',
    role: 'VW Golf R Owner · Milton Keynes',
    vehicle: '2022 VW Golf R (Mk8)',
    outcome: 'Fitted & laser aligned in 3.5 hours',
  },
];

export const DEMO_VEHICLE_PLATES: Record<string, { make: string; model: string; year: number; engine: string }> = {
  'AB19XYZ': { make: 'BMW', model: '3 Series (F30/G20)', year: 2019, engine: '3.0T B58 (374 bhp)' },
  'YP21VRS': { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', year: 2021, engine: '2.0 TSI R (320 bhp)' },
  'GN68BMW': { make: 'BMW', model: 'M2 / M3 / M4 (F80/G80)', year: 2018, engine: '3.0 Twin-Turbo S58 (510 bhp)' },
  'KW17GTI': { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', year: 2017, engine: '2.0 TSI EA888 (245 bhp)' },
  'V800AMV': { make: 'Porsche', model: '911 Carrera / GT3 (991/992)', year: 2020, engine: '3.0 Twin-Turbo Flat-6 (385 bhp)' },
  'ST22ECO': { make: 'Ford', model: 'Fiesta ST (Mk8)', year: 2022, engine: '1.5 EcoBoost 3-Cyl (200 bhp)' },
};
