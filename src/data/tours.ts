export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string;
  accommodation?: string;
}

export interface PriceTier {
  label: string;
  price: number;
}

export interface Tour {
  slug: string;
  destination: string;
  country: string;
  title: string;
  tagline: string;
  summary: string;
  heroImage: string;
  images: string[];
  price: number;
  childPrice?: number;
  currency: "LKR";
  duration: string;
  nights: number;
  days: number;
  groupSize?: string;
  familyFriendly: boolean;
  tags: string[];
  priceTiers?: PriceTier[];
  highlights: string[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  featured: boolean;
}

export const tours: Tour[] = [
  {
    slug: "thailand-tour-4n-5d",
    destination: "Bangkok & Pattaya",
    country: "Thailand",
    title: "Thailand Beach & Culture Tour",
    tagline: "Beaches, coral islands and temple wonders for every kind of traveler",
    summary:
      "From Pattaya's beaches to Bangkok's dazzling temples, this easy-paced Thailand getaway is packed with splashy island days, gentle culture stops, and plenty of downtime to recharge along the way.",
    heroImage: "/images/tours/thailand-1.jpg",
    images: [
      "/images/tours/thailand-1.jpg",
      "/images/tours/thailand-2.jpg",
      "/images/tours/thailand-3.jpg",
      "/images/tours/thailand-4.jpg",
    ],
    price: 62000,
    childPrice: 58000,
    currency: "LKR",
    duration: "4N/5D",
    nights: 4,
    days: 5,
    familyFriendly: true,
    tags: ["Beach", "Family Favourite", "Islands", "Culture"],
    priceTiers: [
      { label: "1-2 guests (per adult)", price: 62000 },
      { label: "3-6 guests (per adult)", price: 54000 },
      { label: "7-8 guests (per adult)", price: 49000 },
      { label: "9+ guests (per adult)", price: 46000 },
    ],
    highlights: [
      "Speedboat day trip to Coral Island for swimming & snorkeling",
      "Free day in Pattaya to explore markets and the coastline",
      "Bangkok temple tour with the dazzling Gems Gallery",
      "Optional add-ons: Alcazar Show, Nong Nooch Garden, Sea Life Ocean World",
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Thailand",
        description:
          "Land at Bangkok Airport and get whisked straight to your Pattaya hotel. Check in from 2-3pm, then wander the local markets and soak up the seaside buzz.",
        accommodation: "Pattaya hotel",
      },
      {
        day: 2,
        title: "A Day of Leisure",
        description:
          "A full free day in Pattaya at your own pace, perfect for topping up on pool time, or add on the Alcazar Show, Nong Nooch Tropical Garden, or Underwater World.",
        meals: "Breakfast, Lunch",
        accommodation: "Pattaya hotel",
      },
      {
        day: 3,
        title: "Coral Island Adventure",
        description:
          "Hop on a speedboat to Coral Island for a whole day of swimming, snorkeling and beach lazing, with a delicious Indian buffet lunch in between.",
        meals: "Breakfast, Lunch, Dinner",
        accommodation: "Hotel",
      },
      {
        day: 4,
        title: "Explore Bangkok: Temples & Gems",
        description:
          "Transfer to Bangkok, stopping at two iconic temples and the sparkling Gems Gallery. In the evening, choose from a dinner cruise, Sea Life Ocean World, or Madame Tussauds.",
        meals: "Breakfast, Brunch",
        accommodation: "Bangkok hotel",
      },
      {
        day: 5,
        title: "Farewell Thailand",
        description:
          "One last breakfast together before your airport transfer home, sandy footprints and all.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "Accommodation at carefully selected hotels in Pattaya and Bangkok",
      "Daily breakfast and specified meals, including Indian buffet lunch on Coral Island",
      "Coral Island tour with speedboat transfers",
      "Bangkok temple tour and Gems Gallery visit",
      "Airport transfers and all intercity transportation",
      "English-speaking tour guide throughout",
      "Entrance fees for all listed visits",
      "Travel insurance",
      "24/7 support hotline",
    ],
    exclusions: [
      "Beverages",
      "Early check-in / late check-out fees",
      "Tips for guides and staff",
      "Personal expenses (laundry, phone calls)",
      "Meals not specified in the itinerary",
    ],
    featured: true,
  },
  {
    slug: "malaysia-tour-3n-4d",
    destination: "Kuala Lumpur & Genting Highlands",
    country: "Malaysia",
    title: "Malaysia Kuala Lumpur & Genting Getaway",
    tagline: "Theme parks, cable cars and city lights for every kind of traveler",
    summary:
      "Thrill rides at Sunway Lagoon, cool mountain air at Genting Highlands, and skyline views from KL Tower: this Malaysia trip mixes big theme park fun with easy city exploring.",
    heroImage: "/images/tours/malaysia-1.jpg",
    images: [
      "/images/tours/malaysia-1.jpg",
      "/images/tours/malaysia-2.jpg",
      "/images/tours/malaysia-3.jpg",
      "/images/tours/malaysia-4.jpg",
    ],
    price: 121900,
    currency: "LKR",
    duration: "3N/4D",
    nights: 3,
    days: 4,
    familyFriendly: true,
    tags: ["Theme Parks", "Family Favourite", "City", "Mountains"],
    highlights: [
      "6-park day pass at Sunway Lagoon: water, wildlife, amusement and more",
      "Genting Highlands cable car ride with a Batu Caves photo stop",
      "KL Tower observation deck views over the skyline",
      "Free day for shopping, spas or the Petronas Twin Towers",
    ],
    itinerary: [
      {
        day: 1,
        title: "Welcome to Kuala Lumpur",
        description:
          "Airport pickup and hotel transfer included. After check-in, settle in before an evening half-day city tour that takes in the KL Tower observation deck.",
      },
      {
        day: 2,
        title: "Discover Genting Highlands",
        description:
          "A full day at Genting Highlands with a photo stop at Batu Caves along the way. Return cable car tickets and transfers included (closed Tuesdays).",
      },
      {
        day: 3,
        title: "Sunway Lagoon Thrills",
        description:
          "Splash, ride and explore across all 6 Sunway Lagoon parks: Nickelodeon, Water, Amusement, Wildlife, Extreme and Scream. Return transfers included (closed Tuesdays).",
      },
      {
        day: 4,
        title: "Leisure Day in Kuala Lumpur",
        description:
          "A self-guided day for markets, malls or a relaxed spa afternoon, with the Petronas Twin Towers as an easy optional stop.",
      },
      {
        day: 5,
        title: "Farewell Malaysia",
        description: "Final breakfast together, then an airport transfer for your departure flight.",
      },
    ],
    inclusions: [
      "Malaysia Tourist Visa",
      "Travel Insurance",
      "Hotel accommodation at selected properties",
      "Daily breakfast",
      "All scheduled activities and excursions",
      "Entrance fees for all attractions",
      "English-speaking guide (groups of 10+)",
      "Airport transfers and inter-location transportation",
    ],
    exclusions: [
      "Flight tickets",
      "Beverages",
      "Meals not specified in the itinerary",
      "Early check-in / late check-out",
      "Gratuities for staff",
      "Personal expenses",
    ],
    featured: true,
  },
  {
    slug: "azerbaijan-tour-4n-5d",
    destination: "Baku and Surroundings",
    country: "Azerbaijan",
    title: "Azerbaijan Baku Discovery Tour",
    tagline: "Fire mountains, ancient old towns and Caspian sea breezes",
    summary:
      "A gently paced discovery of Baku's fairy-tale Old City, the mysterious mud volcanoes of Gobustan, and the legendary flames of Yanar Dag: an easy introduction to the Caucasus for curious travelers.",
    heroImage: "/images/tours/azerbaijan-3.jpg",
    images: [
      "/images/tours/azerbaijan-1.jpg",
      "/images/tours/azerbaijan-2.jpg",
      "/images/tours/azerbaijan-3.jpg",
      "/images/tours/azerbaijan-4.jpg",
      "/images/tours/azerbaijan-5.jpg",
      "/images/tours/azerbaijan-6.jpg",
      "/images/tours/azerbaijan-7.jpg",
    ],
    price: 140500,
    childPrice: 100000,
    currency: "LKR",
    duration: "4N/5D",
    nights: 4,
    days: 5,
    familyFriendly: true,
    tags: ["Culture", "Nature", "History", "Unique"],
    priceTiers: [
      { label: "Standard (per adult)", price: 140500 },
      { label: "5+ guests (per adult)", price: 110000 },
      { label: "9+ guests (per adult)", price: 93000 },
    ],
    highlights: [
      "Icheri Sheher Old City with the Maiden's Tower and Shirvanshahs' Palace",
      "Gobustan's mud volcanoes and ancient petroglyphs",
      "The eternal flames of Yanar Dag and the Ateshgah Fire Temple",
      "Seaside Boulevard stroll with an optional Caspian Sea boat ride",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Baku",
        description: "Airport pickup and hotel check-in, with the rest of the day free for easy exploring.",
      },
      {
        day: 2,
        title: "Baku City Tour",
        description:
          "A full day through Icheri Sheher (Old City), the Shirvanshahs' Palace, Maiden's Tower and the Museum of Miniature Books, followed by the Seaside Boulevard, Carpet Museum and Highland Park views.",
        meals: "Breakfast, Lunch, Dinner",
      },
      {
        day: 3,
        title: "Gobustan Tour",
        description:
          "A day trip to see the mud volcanoes and ancient petroglyphs of Gobustan National Park, with lunch at a local restaurant.",
        meals: "Breakfast, Lunch",
      },
      {
        day: 4,
        title: "Absheron Tour",
        description:
          "Visit the ancient Ateshgah Fire Temple and the naturally burning hillside of Yanar Dag, plus time for shopping at local malls.",
        meals: "Breakfast, Lunch, Dinner",
      },
      {
        day: 5,
        title: "Farewell Day",
        description: "A final breakfast before your airport transfer and departure.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "4-night accommodation in a 4-star hotel",
      "Airport transfers (arrival and departure)",
      "Guided city tours with English-speaking guides",
      "Entrance fees to all mentioned sites",
      "All transportation during the tour",
      "Boat trip on Seaside Boulevard (weather permitting)",
      "Specified meals throughout",
    ],
    exclusions: [
      "Flight tickets",
      "Azerbaijan Tourist Visa and travel insurance",
      "Beverages",
      "Early check-in / late check-out fees",
      "Gratuities for guides and staff",
      "Personal expenses",
    ],
    featured: true,
  },
  {
    slug: "vietnam-tour-4n-5d",
    destination: "Hanoi & Halong Bay",
    country: "Vietnam",
    title: "Vietnam Hanoi & Halong Bay Tour",
    tagline: "Emerald bays, cave adventures and an overnight cruise you won't forget",
    summary:
      "Wander Hanoi's Old Quarter, ride a sampan through limestone caves at Trang An, then spend a magical night aboard a Halong Bay cruise: a Vietnam adventure built for wide-eyed exploring.",
    heroImage: "/images/tours/vietnam-2.jpg",
    images: [
      "/images/tours/vietnam-1.jpg",
      "/images/tours/vietnam-2.jpg",
      "/images/tours/vietnam-3.jpg",
      "/images/tours/vietnam-4.jpg",
    ],
    price: 157000,
    childPrice: 109900,
    currency: "LKR",
    duration: "4N/5D",
    nights: 4,
    days: 5,
    familyFriendly: true,
    tags: ["Cruise", "Nature", "Family Favourite", "Unique"],
    highlights: [
      "Overnight Halong Bay cruise through UNESCO-listed limestone islands",
      "Sampan ride and cave exploring at Ninh Binh's Trang An",
      "Traditional water puppet show in Hanoi",
      "Kayaking, swimming and cave visits from the cruise",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Hanoi: A Warm Welcome",
        description:
          "Airport pickup and transfer to your Old Quarter hotel, with the rest of the day free to explore the streets and sample local delicacies.",
        accommodation: "Hotel in Hanoi",
      },
      {
        day: 2,
        title: "Ninh Binh: Hoa Lu & Trang An Day Tour",
        description:
          "A scenic drive to Ninh Binh to visit ancient temples, enjoy a Vietnamese lunch, ride a sampan through the cave complex, and climb Mua Cave's 500 steps for panoramic views.",
        meals: "Breakfast, Lunch",
        accommodation: "Hotel in Hanoi",
      },
      {
        day: 3,
        title: "Halong Bay: Overnight Cruise",
        description:
          "Board your Halong Bay cruise for a seafood lunch, cave exploring, kayaking and swimming, followed by a gourmet dinner onboard beneath the stars.",
        meals: "Breakfast, Lunch, Dinner",
        accommodation: "Halong Bay Cruise",
      },
      {
        day: 4,
        title: "Halong Bay: Return to Hanoi",
        description:
          "An optional morning tai-chi session and more cave exploring before an early brunch on the return cruise, then free time back in Hanoi.",
        meals: "Breakfast, Brunch",
        accommodation: "Hotel in Hanoi",
      },
      {
        day: 5,
        title: "Farewell Vietnam",
        description: "A final breakfast, some last-minute shopping, then a private transfer to the airport.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "3 nights hotel accommodation in Hanoi + 1 night Halong Bay cruise",
      "Private airport transfers and all inter-city transportation",
      "Water puppet show, city tours and all listed activities",
      "All entrance fees",
      "Experienced tour guide",
      "Travel insurance",
    ],
    exclusions: [
      "Alcoholic beverages",
      "Early check-in / late check-out fees",
      "Tips for guides, drivers and staff",
      "Personal expenses (laundry, phone, etc.)",
      "Meals not specified in the itinerary",
    ],
    featured: true,
  },
  {
    slug: "egypt-tour-3n-4d",
    destination: "Cairo & Alexandria",
    country: "Egypt",
    title: "Egypt Cairo & Alexandria Adventure",
    tagline: "Pyramids, pharaohs and a Nile dinner cruise for curious explorers",
    summary:
      "Stand before the Great Pyramids of Giza, meet Tutankhamen's treasures, and cruise the Nile by night: a bucket-list history adventure you'll be talking about for years.",
    heroImage: "/images/tours/egypt-5.jpg",
    images: [
      "/images/tours/egypt-1.jpg",
      "/images/tours/egypt-2.jpg",
      "/images/tours/egypt-3.jpg",
      "/images/tours/egypt-4.jpg",
      "/images/tours/egypt-5.jpg",
    ],
    price: 165000,
    currency: "LKR",
    duration: "3N/4D",
    nights: 3,
    days: 4,
    groupSize: "Maximum 20 people",
    familyFriendly: true,
    tags: ["History", "Culture", "Bucket List"],
    highlights: [
      "The Great Pyramids of Giza and the Sphinx",
      "Egyptian Museum's Tutankhamen treasures",
      "Nile dinner cruise with belly dance and folklore show",
      "Bibliotheca Alexandrina, the largest library in the world",
    ],
    itinerary: [
      {
        day: 1,
        title: "Cairo Arrival & The Egyptian Museum",
        description:
          "Meet your representative at Cairo International Airport, then explore Tahrir Square, the Egyptian Museum's Tutankhamen treasures and Old Cairo's Hanging Church, finishing with a Nile dinner cruise and cultural show.",
        meals: "Lunch",
      },
      {
        day: 2,
        title: "The Great Pyramids",
        description:
          "Visit the majestic Great Pyramids of Giza and the Sphinx, with panoramic views from the highest plateau (optional Sound & Light Show in the evening).",
        meals: "Breakfast, Lunch",
      },
      {
        day: 3,
        title: "Alexandria Day Trip",
        description:
          "A scenic drive to Alexandria to explore the Catacombs, the Bibliotheca Alexandrina, and Alexandria Fort.",
        meals: "Breakfast, Lunch",
      },
      {
        day: 4,
        title: "Cairo & Final Departure",
        description:
          "A last stop at Khan El Khalili market for souvenirs, then transfer to Cairo International Airport.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "Free local SIM card",
      "Meet & assist service at airports",
      "Private air-conditioned vehicle transfers",
      "3 nights at a 4-star hotel in Cairo (bed & breakfast)",
      "All sightseeing transfers per itinerary",
      "Private guided tours with an English-speaking guide",
      "Entrance fees to most sites",
      "Nile cruise dinner with belly dance and folklore show",
    ],
    exclusions: [
      "Egypt Visa",
      "Travel Insurance",
      "Special archaeological sites (Mummies Room, pyramid interiors, Valley of the Kings)",
      "Optional tours",
      "Beverages",
      "Early check-in / late check-out",
      "Tips and gratuities",
      "Personal expenses",
    ],
    featured: true,
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

export function getFeaturedTours(): Tour[] {
  return tours.filter((tour) => tour.featured);
}

export function getAllTags(): string[] {
  return Array.from(new Set(tours.flatMap((tour) => tour.tags))).sort();
}

export function getAllCountries(): string[] {
  return Array.from(new Set(tours.map((tour) => tour.country))).sort();
}

export function formatLKR(amount: number): string {
  return `LKR ${amount.toLocaleString("en-LK")}`;
}
