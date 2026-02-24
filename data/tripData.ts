export type BudgetTier = 'budget' | 'mid' | 'luxury';
export type TimeOfDay = 'morning' | 'afternoon' | 'evening';
export type ItemCategory = 'flight' | 'hotel' | 'activity' | 'restaurant' | 'transport';

export interface Flight {
  id: string;
  category: 'flight';
  type: 'outbound' | 'return';
  tier: BudgetTier;
  airline: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  duration: string;
  stops: number;
  stopCity?: string;
  price: number;
  class: string;
  provider: string;
  badges: string[];
  refundable: boolean;
}

export interface Hotel {
  id: string;
  category: 'hotel';
  tier: BudgetTier;
  name: string;
  neighborhood: string;
  description: string;
  rating: number;
  reviewCount: number;
  stars: number;
  pricePerNight: number;
  nights: number;
  totalPrice: number;
  provider: string;
  amenities: string[];
  badges: string[];
}

export interface Activity {
  id: string;
  category: 'activity';
  tier: BudgetTier;
  name: string;
  description: string;
  day: number;
  timeOfDay: TimeOfDay;
  duration: string;
  location: string;
  price: number;
  provider: string;
  badges: string[];
}

export interface BudgetBreakdown {
  flights: number;
  hotel: number;
  activities: number;
  food: number;
  transport: number;
  total: number;
}

export type TripItem = Flight | Hotel | Activity;

// ─── FLIGHTS ────────────────────────────────────────────────

export const flights: Flight[] = [
  // OUTBOUND — Budget
  {
    id: 'fl-out-b1',
    category: 'flight',
    type: 'outbound',
    tier: 'budget',
    airline: 'Spirit Airlines',
    from: 'Los Angeles',
    fromCode: 'LAX',
    to: 'New York JFK',
    toCode: 'JFK',
    departureTime: '06:15',
    arrivalTime: '14:45',
    date: 'Mar 15, 2026',
    duration: '5h 30m',
    stops: 1,
    stopCity: 'Atlanta',
    price: 189,
    class: 'Economy',
    provider: 'Google Flights',
    badges: ['Cheapest'],
    refundable: false,
  },
  {
    id: 'fl-out-b2',
    category: 'flight',
    type: 'outbound',
    tier: 'budget',
    airline: 'Frontier',
    from: 'Los Angeles',
    fromCode: 'LAX',
    to: 'New York EWR',
    toCode: 'EWR',
    departureTime: '07:30',
    arrivalTime: '16:20',
    date: 'Mar 15, 2026',
    duration: '5h 50m',
    stops: 1,
    stopCity: 'Denver',
    price: 169,
    class: 'Economy',
    provider: 'Skyscanner',
    badges: [],
    refundable: false,
  },
  // OUTBOUND — Mid
  {
    id: 'fl-out-m1',
    category: 'flight',
    type: 'outbound',
    tier: 'mid',
    airline: 'Delta Air Lines',
    from: 'Los Angeles',
    fromCode: 'LAX',
    to: 'New York JFK',
    toCode: 'JFK',
    departureTime: '08:00',
    arrivalTime: '16:15',
    date: 'Mar 15, 2026',
    duration: '5h 15m',
    stops: 0,
    price: 349,
    class: 'Economy Plus',
    provider: 'Expedia',
    badges: ['Best value', 'Nonstop'],
    refundable: true,
  },
  {
    id: 'fl-out-m2',
    category: 'flight',
    type: 'outbound',
    tier: 'mid',
    airline: 'JetBlue',
    from: 'Los Angeles',
    fromCode: 'LAX',
    to: 'New York JFK',
    toCode: 'JFK',
    departureTime: '09:30',
    arrivalTime: '17:50',
    date: 'Mar 15, 2026',
    duration: '5h 20m',
    stops: 0,
    price: 329,
    class: 'Even More Space',
    provider: 'JetBlue.com',
    badges: ['Nonstop'],
    refundable: true,
  },
  // OUTBOUND — Luxury
  {
    id: 'fl-out-l1',
    category: 'flight',
    type: 'outbound',
    tier: 'luxury',
    airline: 'Delta One',
    from: 'Los Angeles',
    fromCode: 'LAX',
    to: 'New York JFK',
    toCode: 'JFK',
    departureTime: '10:00',
    arrivalTime: '18:05',
    date: 'Mar 15, 2026',
    duration: '5h 05m',
    stops: 0,
    price: 899,
    class: 'Business',
    provider: 'Delta.com',
    badges: ['Lie-flat seat', 'Nonstop', 'Lounge access'],
    refundable: true,
  },
  {
    id: 'fl-out-l2',
    category: 'flight',
    type: 'outbound',
    tier: 'luxury',
    airline: 'United Polaris',
    from: 'Los Angeles',
    fromCode: 'LAX',
    to: 'New York EWR',
    toCode: 'EWR',
    departureTime: '11:00',
    arrivalTime: '19:10',
    date: 'Mar 15, 2026',
    duration: '5h 10m',
    stops: 0,
    price: 949,
    class: 'Business',
    provider: 'United.com',
    badges: ['Lie-flat seat', 'Nonstop'],
    refundable: true,
  },
  // RETURN — Budget
  {
    id: 'fl-ret-b1',
    category: 'flight',
    type: 'return',
    tier: 'budget',
    airline: 'Spirit Airlines',
    from: 'New York JFK',
    fromCode: 'JFK',
    to: 'Los Angeles',
    toCode: 'LAX',
    departureTime: '07:00',
    arrivalTime: '12:30',
    date: 'Mar 19, 2026',
    duration: '5h 30m',
    stops: 1,
    stopCity: 'Fort Lauderdale',
    price: 179,
    class: 'Economy',
    provider: 'Google Flights',
    badges: ['Cheapest'],
    refundable: false,
  },
  {
    id: 'fl-ret-b2',
    category: 'flight',
    type: 'return',
    tier: 'budget',
    airline: 'Frontier',
    from: 'New York EWR',
    fromCode: 'EWR',
    to: 'Los Angeles',
    toCode: 'LAX',
    departureTime: '06:30',
    arrivalTime: '12:20',
    date: 'Mar 19, 2026',
    duration: '5h 50m',
    stops: 1,
    stopCity: 'Denver',
    price: 159,
    class: 'Economy',
    provider: 'Skyscanner',
    badges: [],
    refundable: false,
  },
  // RETURN — Mid
  {
    id: 'fl-ret-m1',
    category: 'flight',
    type: 'return',
    tier: 'mid',
    airline: 'Delta Air Lines',
    from: 'New York JFK',
    fromCode: 'JFK',
    to: 'Los Angeles',
    toCode: 'LAX',
    departureTime: '18:00',
    arrivalTime: '21:20',
    date: 'Mar 19, 2026',
    duration: '6h 20m',
    stops: 0,
    price: 339,
    class: 'Economy Plus',
    provider: 'Expedia',
    badges: ['Best value', 'Nonstop'],
    refundable: true,
  },
  {
    id: 'fl-ret-m2',
    category: 'flight',
    type: 'return',
    tier: 'mid',
    airline: 'American Airlines',
    from: 'New York JFK',
    fromCode: 'JFK',
    to: 'Los Angeles',
    toCode: 'LAX',
    departureTime: '19:30',
    arrivalTime: '22:45',
    date: 'Mar 19, 2026',
    duration: '6h 15m',
    stops: 0,
    price: 359,
    class: 'Main Cabin Extra',
    provider: 'AA.com',
    badges: ['Nonstop'],
    refundable: true,
  },
  // RETURN — Luxury
  {
    id: 'fl-ret-l1',
    category: 'flight',
    type: 'return',
    tier: 'luxury',
    airline: 'Delta One',
    from: 'New York JFK',
    fromCode: 'JFK',
    to: 'Los Angeles',
    toCode: 'LAX',
    departureTime: '20:00',
    arrivalTime: '23:15',
    date: 'Mar 19, 2026',
    duration: '6h 15m',
    stops: 0,
    price: 879,
    class: 'Business',
    provider: 'Delta.com',
    badges: ['Lie-flat seat', 'Nonstop', 'Lounge access'],
    refundable: true,
  },
  {
    id: 'fl-ret-l2',
    category: 'flight',
    type: 'return',
    tier: 'luxury',
    airline: 'United Polaris',
    from: 'New York EWR',
    fromCode: 'EWR',
    to: 'Los Angeles',
    toCode: 'LAX',
    departureTime: '21:00',
    arrivalTime: '00:10+1',
    date: 'Mar 19, 2026',
    duration: '6h 10m',
    stops: 0,
    price: 929,
    class: 'Business',
    provider: 'United.com',
    badges: ['Lie-flat seat', 'Nonstop'],
    refundable: true,
  },
];

// ─── HOTELS ─────────────────────────────────────────────────

export const hotels: Hotel[] = [
  // Budget
  {
    id: 'ht-b1',
    category: 'hotel',
    tier: 'budget',
    name: 'Pod 51',
    neighborhood: 'Midtown East',
    description: 'Compact, modern micro-hotel in the heart of Midtown. Perfect for travelers who spend most of their time exploring the city.',
    rating: 4.1,
    reviewCount: 3245,
    stars: 2,
    pricePerNight: 89,
    nights: 4,
    totalPrice: 356,
    provider: 'Booking.com',
    amenities: ['Free WiFi', 'Rooftop bar', 'AC', '24h reception'],
    badges: ['Best value'],
  },
  {
    id: 'ht-b2',
    category: 'hotel',
    tier: 'budget',
    name: 'HI NYC Hostel',
    neighborhood: 'Upper West Side',
    description: 'Friendly hostel near Central Park with a large common area, kitchen, and organized walking tours.',
    rating: 4.0,
    reviewCount: 2180,
    stars: 2,
    pricePerNight: 65,
    nights: 4,
    totalPrice: 260,
    provider: 'Hostelworld',
    amenities: ['Free WiFi', 'Shared kitchen', 'Tours', 'Laundry'],
    badges: ['Cheapest'],
  },
  {
    id: 'ht-b3',
    category: 'hotel',
    tier: 'budget',
    name: 'The Jane Hotel',
    neighborhood: 'West Village',
    description: 'Historic boutique hotel with a nautical theme, featuring cozy cabin-style rooms and a legendary ballroom bar.',
    rating: 3.9,
    reviewCount: 1870,
    stars: 2,
    pricePerNight: 99,
    nights: 4,
    totalPrice: 396,
    provider: 'Hotels.com',
    amenities: ['Free WiFi', 'Bar', 'Historic building', 'Lounge'],
    badges: ['Unique experience'],
  },
  // Mid
  {
    id: 'ht-m1',
    category: 'hotel',
    tier: 'mid',
    name: 'Hyatt Place Times Square',
    neighborhood: 'Midtown West',
    description: 'Modern hotel steps from Broadway and Times Square with spacious rooms, complimentary breakfast, and a 24/7 Gallery Market.',
    rating: 4.3,
    reviewCount: 5420,
    stars: 3,
    pricePerNight: 199,
    nights: 4,
    totalPrice: 796,
    provider: 'Hyatt.com',
    amenities: ['Free breakfast', 'Fitness center', 'Free WiFi', 'Room service'],
    badges: ['Popular', 'Free breakfast'],
  },
  {
    id: 'ht-m2',
    category: 'hotel',
    tier: 'mid',
    name: 'Arlo NoMad',
    neighborhood: 'NoMad',
    description: 'Stylish lifestyle hotel in the trendy NoMad district with a stunning rooftop bar and curated local experiences.',
    rating: 4.4,
    reviewCount: 3890,
    stars: 4,
    pricePerNight: 229,
    nights: 4,
    totalPrice: 916,
    provider: 'Expedia',
    amenities: ['Rooftop bar', 'Fitness center', 'Free WiFi', 'Concierge'],
    badges: ['Best value', 'Rooftop bar'],
  },
  {
    id: 'ht-m3',
    category: 'hotel',
    tier: 'mid',
    name: 'Moxy NYC Chelsea',
    neighborhood: 'Chelsea',
    description: 'Playful Marriott boutique hotel near the High Line with a vibrant lobby bar and Instagram-worthy design touches.',
    rating: 4.2,
    reviewCount: 4100,
    stars: 3,
    pricePerNight: 189,
    nights: 4,
    totalPrice: 756,
    provider: 'Marriott.com',
    amenities: ['Free WiFi', 'Bar', 'Fitness center', 'Photo booth'],
    badges: ['Trendy'],
  },
  // Luxury
  {
    id: 'ht-l1',
    category: 'hotel',
    tier: 'luxury',
    name: 'The Plaza',
    neighborhood: 'Midtown / Central Park',
    description: 'Iconic 5-star landmark hotel at Central Park South offering legendary service, opulent suites, and world-class dining.',
    rating: 4.7,
    reviewCount: 8920,
    stars: 5,
    pricePerNight: 699,
    nights: 4,
    totalPrice: 2796,
    provider: 'Booking.com',
    amenities: ['Spa', 'Concierge', 'Butler service', 'Fine dining', 'Central Park views'],
    badges: ['Iconic', 'Legendary'],
  },
  {
    id: 'ht-l2',
    category: 'hotel',
    tier: 'luxury',
    name: 'The Standard, High Line',
    neighborhood: 'Meatpacking District',
    description: 'Ultra-cool design hotel straddling the High Line with floor-to-ceiling windows, Le Bain rooftop, and the Boom Boom Room.',
    rating: 4.5,
    reviewCount: 6340,
    stars: 5,
    pricePerNight: 549,
    nights: 4,
    totalPrice: 2196,
    provider: 'Expedia',
    amenities: ['Rooftop bar', 'Spa', 'Restaurant', 'Biergarten', 'Hudson River views'],
    badges: ['Design hotel', 'Best views'],
  },
  {
    id: 'ht-l3',
    category: 'hotel',
    tier: 'luxury',
    name: '1 Hotel Brooklyn Bridge',
    neighborhood: 'DUMBO, Brooklyn',
    description: 'Sustainable luxury hotel with breathtaking Manhattan skyline views from the rooftop pool. Nature-inspired design and farm-to-table dining.',
    rating: 4.6,
    reviewCount: 4780,
    stars: 5,
    pricePerNight: 489,
    nights: 4,
    totalPrice: 1956,
    provider: 'Hotels.com',
    amenities: ['Rooftop pool', 'Spa', 'Gym', 'Restaurant', 'Skyline views'],
    badges: ['Eco-luxury', 'Rooftop pool'],
  },
];

// ─── ACTIVITIES (4-day itinerary) ───────────────────────────

export const activities: Activity[] = [
  // ── DAY 1: Arrival & Downtown ──
  // Morning
  {
    id: 'act-d1-m-b',
    category: 'activity',
    tier: 'budget',
    name: 'AirTrain + Subway to Manhattan',
    description: 'Take the AirTrain from JFK to Jamaica station, then the E train to Midtown. The most affordable way into the city.',
    day: 1,
    timeOfDay: 'morning',
    duration: '1h 15m',
    location: 'JFK → Manhattan',
    price: 11,
    provider: 'MTA',
    badges: ['Local experience'],
  },
  {
    id: 'act-d1-m-m',
    category: 'activity',
    tier: 'mid',
    name: 'Shared Airport Shuttle',
    description: 'Door-to-door shared shuttle service from JFK to your hotel. Comfortable and hassle-free.',
    day: 1,
    timeOfDay: 'morning',
    duration: '1h',
    location: 'JFK → Hotel',
    price: 35,
    provider: 'SuperShuttle',
    badges: ['Convenient'],
  },
  {
    id: 'act-d1-m-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Private Black Car Transfer',
    description: 'Premium black car service with meet & greet at arrivals. Complimentary water and WiFi.',
    day: 1,
    timeOfDay: 'morning',
    duration: '45m',
    location: 'JFK → Hotel',
    price: 95,
    provider: 'Blacklane',
    badges: ['Premium', 'Meet & greet'],
  },
  // Afternoon
  {
    id: 'act-d1-a-b',
    category: 'activity',
    tier: 'budget',
    name: 'Walk the Brooklyn Bridge',
    description: 'Cross the iconic Brooklyn Bridge on foot and explore DUMBO. Stop for a famous Grimaldi\'s pizza slice.',
    day: 1,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'Brooklyn Bridge & DUMBO',
    price: 0,
    provider: 'Self-guided',
    badges: ['Free', 'Iconic'],
  },
  {
    id: 'act-d1-a-m',
    category: 'activity',
    tier: 'mid',
    name: 'Brooklyn Bridge & DUMBO Walking Tour',
    description: 'Expert-guided walking tour across the Brooklyn Bridge with local food tastings in DUMBO.',
    day: 1,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'Brooklyn Bridge & DUMBO',
    price: 45,
    provider: 'GetYourGuide',
    badges: ['Popular', 'Guided'],
  },
  {
    id: 'act-d1-a-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Private DUMBO & Brooklyn Heights Tour',
    description: 'Private guide with a curated artisan food & culture walk through Brooklyn\'s most photogenic neighborhoods.',
    day: 1,
    timeOfDay: 'afternoon',
    duration: '4h',
    location: 'Brooklyn Bridge, DUMBO & Heights',
    price: 150,
    provider: 'Context Travel',
    badges: ['Private guide', 'Premium'],
  },
  // Evening
  {
    id: 'act-d1-e-b',
    category: 'activity',
    tier: 'budget',
    name: 'Dinner at Joe\'s Pizza',
    description: 'Legendary Greenwich Village pizza joint. Grab a classic New York slice for a true local experience.',
    day: 1,
    timeOfDay: 'evening',
    duration: '1h',
    location: 'Greenwich Village',
    price: 15,
    provider: 'Yelp',
    badges: ['Local favorite'],
  },
  {
    id: 'act-d1-e-m',
    category: 'activity',
    tier: 'mid',
    name: 'Dinner at Carbone',
    description: 'Acclaimed Italian-American restaurant in Greenwich Village. Reservations recommended weeks in advance.',
    day: 1,
    timeOfDay: 'evening',
    duration: '2h',
    location: 'Greenwich Village',
    price: 85,
    provider: 'Resy',
    badges: ['Celebrity hotspot', 'Hard to book'],
  },
  {
    id: 'act-d1-e-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Dinner at Le Bernardin',
    description: 'Three Michelin-starred French seafood restaurant. One of the finest dining experiences in the world.',
    day: 1,
    timeOfDay: 'evening',
    duration: '2.5h',
    location: 'Midtown West',
    price: 195,
    provider: 'OpenTable',
    badges: ['3 Michelin stars', 'World-class'],
  },

  // ── DAY 2: Midtown & Culture ──
  // Morning
  {
    id: 'act-d2-m-b',
    category: 'activity',
    tier: 'budget',
    name: 'Central Park Morning Walk',
    description: 'Free self-guided walk through Central Park — Bethesda Fountain, Bow Bridge, Strawberry Fields, and the Great Lawn.',
    day: 2,
    timeOfDay: 'morning',
    duration: '2h',
    location: 'Central Park',
    price: 0,
    provider: 'Self-guided',
    badges: ['Free', 'Iconic'],
  },
  {
    id: 'act-d2-m-m',
    category: 'activity',
    tier: 'mid',
    name: 'Central Park Bike Tour',
    description: 'Guided 2-hour bike tour through Central Park\'s highlights. Bikes & helmets included.',
    day: 2,
    timeOfDay: 'morning',
    duration: '2h',
    location: 'Central Park',
    price: 49,
    provider: 'Viator',
    badges: ['Popular', 'Active'],
  },
  {
    id: 'act-d2-m-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Private Horse & Carriage in Central Park',
    description: 'Private horse-drawn carriage ride through Central Park with champagne and personalized route.',
    day: 2,
    timeOfDay: 'morning',
    duration: '1h',
    location: 'Central Park',
    price: 175,
    provider: 'NYC Carriages',
    badges: ['Romantic', 'Premium'],
  },
  // Afternoon
  {
    id: 'act-d2-a-b',
    category: 'activity',
    tier: 'budget',
    name: 'The Metropolitan Museum of Art',
    description: 'Explore the Met\'s 5,000 years of art. Pay-what-you-wish admission for NYC residents, suggested $30 for visitors.',
    day: 2,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'Upper East Side',
    price: 30,
    provider: 'MetMuseum.org',
    badges: ['Must-see', 'World-class'],
  },
  {
    id: 'act-d2-a-m',
    category: 'activity',
    tier: 'mid',
    name: 'MoMA — Museum of Modern Art',
    description: 'Explore iconic modern masterpieces including Starry Night, Campbell\'s Soup Cans, and Les Demoiselles d\'Avignon.',
    day: 2,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'Midtown',
    price: 30,
    provider: 'MoMA.org',
    badges: ['Must-see', 'Iconic'],
  },
  {
    id: 'act-d2-a-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Private Met Museum Guided Tour',
    description: 'Exclusive after-hours private tour of the Met with an art historian guide. Champagne included.',
    day: 2,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'Upper East Side',
    price: 295,
    provider: 'Walks of New York',
    badges: ['Exclusive', 'Private guide'],
  },
  // Evening
  {
    id: 'act-d2-e-b',
    category: 'activity',
    tier: 'budget',
    name: 'TKTS Booth — Discount Broadway Tickets',
    description: 'Score same-day Broadway tickets at 20-50% off from the iconic TKTS booth in Times Square.',
    day: 2,
    timeOfDay: 'evening',
    duration: '3h',
    location: 'Times Square / Theater District',
    price: 69,
    provider: 'TKTS',
    badges: ['Discount', 'Must-do'],
  },
  {
    id: 'act-d2-e-m',
    category: 'activity',
    tier: 'mid',
    name: 'Broadway Show — Hamilton',
    description: 'The cultural phenomenon. Experience the hip-hop musical about Alexander Hamilton at the Richard Rodgers Theatre.',
    day: 2,
    timeOfDay: 'evening',
    duration: '3h',
    location: 'Theater District',
    price: 179,
    provider: 'Telecharge',
    badges: ['Iconic', 'Must-see'],
  },
  {
    id: 'act-d2-e-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Premium Broadway + Backstage Tour',
    description: 'Premium orchestra seats for a hit Broadway show followed by an exclusive backstage meet-and-greet.',
    day: 2,
    timeOfDay: 'evening',
    duration: '4h',
    location: 'Theater District',
    price: 399,
    provider: 'Broadway.com',
    badges: ['VIP', 'Backstage access'],
  },

  // ── DAY 3: Neighborhoods & Nightlife ──
  // Morning
  {
    id: 'act-d3-m-b',
    category: 'activity',
    tier: 'budget',
    name: 'Chelsea Market & High Line Walk',
    description: 'Browse Chelsea Market\'s artisan vendors, then walk the High Line elevated park all the way to Hudson Yards.',
    day: 3,
    timeOfDay: 'morning',
    duration: '3h',
    location: 'Chelsea / Meatpacking',
    price: 10,
    provider: 'Self-guided',
    badges: ['Free (walk)', 'Trendy'],
  },
  {
    id: 'act-d3-m-m',
    category: 'activity',
    tier: 'mid',
    name: 'Chelsea Market Food Tour',
    description: 'Guided food tour with 8 tastings at Chelsea Market, including artisan cheeses, lobster, and hand-pulled noodles.',
    day: 3,
    timeOfDay: 'morning',
    duration: '2.5h',
    location: 'Chelsea Market',
    price: 59,
    provider: 'GetYourGuide',
    badges: ['Popular', 'Foodie'],
  },
  {
    id: 'act-d3-m-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Private Food & Architecture Tour',
    description: 'Private guided tour combining Chelsea Market tastings, High Line architecture, and Hudson Yards with VIP Edge access.',
    day: 3,
    timeOfDay: 'morning',
    duration: '4h',
    location: 'Chelsea / Hudson Yards',
    price: 195,
    provider: 'Urban Adventures',
    badges: ['Private', 'Premium'],
  },
  // Afternoon
  {
    id: 'act-d3-a-b',
    category: 'activity',
    tier: 'budget',
    name: 'Explore SoHo & Greenwich Village',
    description: 'Wander the cobblestone streets of SoHo, browse bookshops in the Village, and people-watch at Washington Square Park.',
    day: 3,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'SoHo & Greenwich Village',
    price: 0,
    provider: 'Self-guided',
    badges: ['Free', 'Local vibes'],
  },
  {
    id: 'act-d3-a-m',
    category: 'activity',
    tier: 'mid',
    name: 'SoHo Shopping & Village Food Walk',
    description: 'Explore SoHo\'s boutiques and discover hidden food gems in Greenwich Village with a local guide.',
    day: 3,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'SoHo & Greenwich Village',
    price: 55,
    provider: 'Airbnb Experiences',
    badges: ['Local guide', 'Hidden gems'],
  },
  {
    id: 'act-d3-a-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Personal Shopper in SoHo',
    description: 'Curated shopping experience with a personal stylist through SoHo\'s designer boutiques and exclusive showrooms.',
    day: 3,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'SoHo',
    price: 250,
    provider: 'SoHo Stylist Co.',
    badges: ['Exclusive', 'Personal stylist'],
  },
  // Evening
  {
    id: 'act-d3-e-b',
    category: 'activity',
    tier: 'budget',
    name: 'Comedy Cellar Show',
    description: 'World-famous underground comedy club in Greenwich Village. Surprise A-list comedians drop in regularly.',
    day: 3,
    timeOfDay: 'evening',
    duration: '2h',
    location: 'Greenwich Village',
    price: 24,
    provider: 'ComedyCellar.com',
    badges: ['Legendary', 'Must-do'],
  },
  {
    id: 'act-d3-e-m',
    category: 'activity',
    tier: 'mid',
    name: 'Jazz at Village Vanguard + Dinner',
    description: 'Iconic jazz club experience with a prix fixe dinner at a nearby Village restaurant.',
    day: 3,
    timeOfDay: 'evening',
    duration: '3h',
    location: 'Greenwich Village',
    price: 95,
    provider: 'Fever',
    badges: ['Iconic venue', 'Live music'],
  },
  {
    id: 'act-d3-e-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Rooftop Cocktails at The Peak',
    description: 'Exclusive cocktails at the highest outdoor rooftop bar in NYC at Hudson Yards, followed by a private speakeasy experience.',
    day: 3,
    timeOfDay: 'evening',
    duration: '3h',
    location: 'Hudson Yards / West Village',
    price: 175,
    provider: 'Concierge',
    badges: ['VIP', 'Skyline views'],
  },

  // ── DAY 4: Last Day & Departure ──
  // Morning
  {
    id: 'act-d4-m-b',
    category: 'activity',
    tier: 'budget',
    name: 'Staten Island Ferry (Free!)',
    description: 'Free ferry ride with spectacular views of the Statue of Liberty and Manhattan skyline. Best free activity in NYC.',
    day: 4,
    timeOfDay: 'morning',
    duration: '1h',
    location: 'Lower Manhattan → Staten Island',
    price: 0,
    provider: 'NYC Ferry',
    badges: ['Free', 'Statue of Liberty views'],
  },
  {
    id: 'act-d4-m-m',
    category: 'activity',
    tier: 'mid',
    name: 'Statue of Liberty & Ellis Island',
    description: 'Ferry tickets with pedestal access to the Statue of Liberty and self-guided tour of the Ellis Island Immigration Museum.',
    day: 4,
    timeOfDay: 'morning',
    duration: '4h',
    location: 'Liberty Island & Ellis Island',
    price: 24,
    provider: 'Statue Cruises',
    badges: ['Must-see', 'Iconic'],
  },
  {
    id: 'act-d4-m-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Private Yacht to Statue of Liberty',
    description: 'Private sailing yacht experience around the Statue of Liberty with champagne brunch and a dedicated captain.',
    day: 4,
    timeOfDay: 'morning',
    duration: '3h',
    location: 'New York Harbor',
    price: 395,
    provider: 'Sail NYC',
    badges: ['Private', 'Once-in-a-lifetime'],
  },
  // Afternoon
  {
    id: 'act-d4-a-b',
    category: 'activity',
    tier: 'budget',
    name: 'Subway to Airport + Departure',
    description: 'Take the A train to JFK or NJ Transit to EWR. Grab a last bagel from a street cart on the way!',
    day: 4,
    timeOfDay: 'afternoon',
    duration: '1.5h',
    location: 'Hotel → Airport',
    price: 11,
    provider: 'MTA',
    badges: ['Budget-friendly'],
  },
  {
    id: 'act-d4-a-m',
    category: 'activity',
    tier: 'mid',
    name: 'Last-Minute Shopping & Airport Transfer',
    description: 'Quick shopping stop at 5th Avenue or Times Square, then a shared shuttle to the airport.',
    day: 4,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: 'Midtown → Airport',
    price: 45,
    provider: 'SuperShuttle',
    badges: ['Convenient'],
  },
  {
    id: 'act-d4-a-l',
    category: 'activity',
    tier: 'luxury',
    name: 'Bergdorf Goodman + Black Car to Airport',
    description: 'Final shopping at Bergdorf Goodman with personal shopping assistance, followed by a luxury black car to the airport.',
    day: 4,
    timeOfDay: 'afternoon',
    duration: '3h',
    location: '5th Avenue → Airport',
    price: 145,
    provider: 'Blacklane',
    badges: ['Premium', 'Door-to-door'],
  },
];

// ─── HELPERS ────────────────────────────────────────────────

export function getFlightsByTier(tier: BudgetTier): { outbound: Flight[]; return_: Flight[] } {
  return {
    outbound: flights.filter(f => f.tier === tier && f.type === 'outbound'),
    return_: flights.filter(f => f.tier === tier && f.type === 'return'),
  };
}

export function getHotelsByTier(tier: BudgetTier): Hotel[] {
  return hotels.filter(h => h.tier === tier);
}

export function getActivitiesByTier(tier: BudgetTier): Activity[] {
  return activities.filter(a => a.tier === tier);
}

export function getActivitiesByDay(tier: BudgetTier, day: number): Activity[] {
  return activities.filter(a => a.tier === tier && a.day === day);
}

export function getItemById(id: string): TripItem | undefined {
  return [...flights, ...hotels, ...activities].find(item => item.id === id);
}

export function getAlternatives(item: TripItem, tier: BudgetTier): TripItem[] {
  if (item.category === 'flight') {
    const fl = item as Flight;
    return flights.filter(f => f.tier === tier && f.type === fl.type && f.id !== item.id);
  }
  if (item.category === 'hotel') {
    return hotels.filter(h => h.tier === tier && h.id !== item.id);
  }
  if (item.category === 'activity') {
    const act = item as Activity;
    return activities.filter(a => a.tier === tier && a.day === act.day && a.timeOfDay === act.timeOfDay && a.id !== item.id);
  }
  return [];
}

export function calculateBudget(tier: BudgetTier): BudgetBreakdown {
  const tierFlights = flights.filter(f => f.tier === tier);
  const outbound = tierFlights.find(f => f.type === 'outbound');
  const ret = tierFlights.find(f => f.type === 'return');
  const flightTotal = (outbound?.price ?? 0) + (ret?.price ?? 0);

  const tierHotels = hotels.filter(h => h.tier === tier);
  const hotelTotal = tierHotels[0]?.totalPrice ?? 0;

  const tierActivities = activities.filter(a => a.tier === tier);
  const activityTotal = tierActivities.reduce((sum, a) => sum + a.price, 0);

  const foodEstimate = tier === 'budget' ? 160 : tier === 'mid' ? 400 : 900;
  const transportEstimate = tier === 'budget' ? 50 : tier === 'mid' ? 120 : 300;

  return {
    flights: flightTotal,
    hotel: hotelTotal,
    activities: activityTotal,
    food: foodEstimate,
    transport: transportEstimate,
    total: flightTotal + hotelTotal + activityTotal + foodEstimate + transportEstimate,
  };
}

export const aiReasoning: string[] = [
  'Optimized itinerary for walkability — grouped activities by neighborhood',
  'Selected accommodations with best review-to-price ratio in each tier',
  'Balanced cultural landmarks, food experiences, and entertainment',
  'Prioritized iconic NYC experiences within your timeframe',
  'Included free/low-cost options alongside premium picks',
  'Restaurant picks based on proximity to daily activities',
  'Factored in travel time between activities for realistic scheduling',
];

export const tripMeta = {
  destination: 'New York City',
  startDate: 'Mar 15, 2026',
  endDate: 'Mar 19, 2026',
  travelers: 2,
  days: 4,
};
