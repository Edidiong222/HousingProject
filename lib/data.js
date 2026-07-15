export const propertyTypes = ["Apartment", "Townhouse", "Loft", "House", "Studio"];

export const listings = [
  {
    id: "atelier-loft",
    title: "Atelier Loft with Private Courtyard",
    location: "Brooklyn Heights, New York",
    price: 4200,
    bedrooms: 2,
    baths: 2,
    type: "Loft",
    sqft: 1180,
    pets: true,
    preference: "Long-term tenants",
    match: 96,
    rating: 4.92,
    landlord: "Mara Elian",
    landlordRole: "Verified independent landlord",
    landlordImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
    ],
    amenities: ["Private courtyard", "Chef kitchen", "In-unit laundry", "Dedicated workspace", "Doorman"],
    description: "A refined loft designed for tenants who want quiet, light, and a landlord relationship built around responsive communication. The lease package includes transparent maintenance expectations and flexible renewal options."
  },
  {
    id: "crescent-residence",
    title: "Crescent Residence near the Arts District",
    location: "Downtown Los Angeles, California",
    price: 3650,
    bedrooms: 1,
    baths: 1,
    type: "Apartment",
    sqft: 860,
    pets: false,
    preference: "Professionals",
    match: 91,
    rating: 4.86,
    landlord: "Daniel Park",
    landlordRole: "Portfolio landlord",
    landlordImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1400&q=85"
    ],
    amenities: ["Rooftop terrace", "Concierge", "Fitness studio", "EV parking", "Package room"],
    description: "A polished one-bedroom with strong transit access, a calm amenity suite, and a landlord team that prioritizes predictable response times and digital lease management."
  },
  {
    id: "willow-townhouse",
    title: "Willow Townhouse with Garden Suite",
    location: "Capitol Hill, Washington DC",
    price: 5400,
    bedrooms: 3,
    baths: 2.5,
    type: "Townhouse",
    sqft: 1720,
    pets: true,
    preference: "Families",
    match: 94,
    rating: 4.95,
    landlord: "Nora Whitcomb",
    landlordRole: "Local owner-operator",
    landlordImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566752734-2a0fd6b38f8b?auto=format&fit=crop&w=1400&q=85"
    ],
    amenities: ["Garden suite", "Mudroom", "School proximity", "Pet wash", "Smart security"],
    description: "A thoughtful townhouse for a settled household, with flexible storage, a garden-level guest suite, and a landlord who lives nearby for efficient maintenance coordination."
  },
  {
    id: "harbor-house",
    title: "Harbor House with Skyline Lounge",
    location: "Seaport, Boston",
    price: 6100,
    bedrooms: 2,
    baths: 2,
    type: "Apartment",
    sqft: 1325,
    pets: true,
    preference: "Relocation-ready tenants",
    match: 89,
    rating: 4.88,
    landlord: "Avery Stone",
    landlordRole: "Institutional leasing partner",
    landlordImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=85",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
    ],
    amenities: ["Water views", "Resident lounge", "Bike storage", "Guest suite", "24-hour maintenance"],
    description: "An elevated harbor residence for tenants who value service consistency, verified building standards, and a move-in process that can be completed remotely."
  },
  {
    id: "juniper-studio",
    title: "Juniper Studio beside the Greenway",
    location: "Austin, Texas",
    price: 2250,
    bedrooms: 0,
    baths: 1,
    type: "Studio",
    sqft: 590,
    pets: false,
    preference: "First-time renters",
    match: 87,
    rating: 4.81,
    landlord: "Selene Ortiz",
    landlordRole: "Boutique landlord",
    landlordImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85",
    image: "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600607688960-e095ff83135c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1400&q=85"
    ],
    amenities: ["Built-in storage", "Walkable cafes", "Bike room", "Digital lease", "Quiet hours"],
    description: "A compact premium studio with excellent storage, warm finishes, and a landlord who provides clear onboarding for first-time renters."
  },
  {
    id: "elm-house",
    title: "Elm House with Sunroom and Workshop",
    location: "Evanston, Illinois",
    price: 4850,
    bedrooms: 4,
    baths: 3,
    type: "House",
    sqft: 2180,
    pets: true,
    preference: "Long-term tenants",
    match: 93,
    rating: 4.9,
    landlord: "Julian Reed",
    landlordRole: "Verified private landlord",
    landlordImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=85",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600566752734-2a0fd6b38f8b?auto=format&fit=crop&w=1400&q=85",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1400&q=85"
    ],
    amenities: ["Sunroom", "Workshop", "Fenced yard", "Finished basement", "Solar panels"],
    description: "A gracious single-family home with room to grow, built for tenants who want stability and a direct relationship with a responsive owner."
  }
];

export const testimonials = [
  {
    quote: "The landlord profile told me how communication would actually work before I toured. That changed everything.",
    name: "Priya S.",
    role: "Tenant matched in 9 days"
  },
  {
    quote: "We found tenants who cared about the home, not just the price. The application quality was dramatically better.",
    name: "Marcus L.",
    role: "Landlord, 4 active homes"
  },
  {
    quote: "The platform made rent terms, pet rules, and maintenance expectations clear before the first message.",
    name: "Elena R.",
    role: "Relocation renter"
  }
];
