// Central business configuration — edit here to update info site-wide
const business = {
  name: "Pacific Junk Hauling",
  shortName: "Pacific Junk Hauling",
  tagline: "We Haul It All. You Relax.",
  slogan: "Local. Reliable. Responsible.",
  phone: "949-323-7126",
  phoneHref: "tel:+19493237126",
  email: "info@pacificjunkhauling.com",
  address: {
    city: "Mission Viejo",
    state: "CA",
    full: "Mission Viejo, CA",
  },
  website: "https://pacificjunkhauling.com",
  domain: "pacificjunkhauling.com",

  primaryServiceArea: "South Orange County",
  serviceAreas: [
    "Mission Viejo",
    "Lake Forest",
    "Laguna Niguel",
    "Rancho Santa Margarita",
    "Aliso Viejo",
    "Laguna Hills",
    "San Juan Capistrano",
    "Dana Point",
    "Laguna Beach",
    "Irvine",
    "Coto de Caza",
    "San Clemente",
  ],

  hours: {
    weekday: "7:00 AM – 7:00 PM",
    saturday: "7:00 AM – 7:00 PM",
    sunday: "8:00 AM – 5:00 PM",
  },

  social: {
    facebook: "https://facebook.com/pacificjunkhauling",
    instagram: "https://instagram.com/pacificjunkhauling",
    google: "https://g.page/pacificjunkhauling",
  },

  founded: 2018,
  yearsInBusiness: new Date().getFullYear() - 2018,

  trustBadges: [
    "Licensed & Insured",
    "Same-Day Service Available",
    "Eco-Friendly Disposal",
    "Free, No-Obligation Estimates",
  ],

  services: [
    {
      id: "residential",
      title: "Residential Junk Removal",
      description:
        "Garage cleanouts, old furniture, appliances, and yard waste. We clear it out so you can get your space back.",
      icon: "home",
    },
    {
      id: "commercial",
      title: "Commercial Junk Removal",
      description:
        "Office cleanouts, retail fixtures, construction debris. We work around your schedule with minimal disruption.",
      icon: "building",
    },
    {
      id: "furniture",
      title: "Furniture & Appliance Removal",
      description:
        "Couches, mattresses, refrigerators, washers & dryers. Heavy items hauled safely without damaging your home.",
      icon: "sofa",
    },
    {
      id: "estate",
      title: "Estate & Foreclosure Cleanouts",
      description:
        "Compassionate, thorough cleanouts for estates, evictions, and foreclosures. Handled with care and discretion.",
      icon: "key",
    },
    {
      id: "construction",
      title: "Construction Debris Removal",
      description:
        "Drywall, lumber, tile, and remodel debris removed quickly so your job site stays safe and on schedule.",
      icon: "hammer",
    },
    {
      id: "yard",
      title: "Yard Waste & Storage Cleanouts",
      description:
        "Storage units, sheds, and yard debris. Green waste, old equipment, and clutter hauled away same day.",
      icon: "leaf",
    },
  ],

    pricing: {
    note: "Every job is different — pricing is based on volume and labor. Call or request a free estimate for an exact quote.",
    points: [
      "Pricing is based on how much space your items take up in our truck",
      "You only pay for what we remove",
      "Every estimate is free and upfront before we start",
      "No guessing. No pressure. No surprises.",
    ],
    tiers: [
      {
        label: "Minimum Load",
        priceRange: "$99+",
        description: "A few items — single pieces of furniture or small hauls.",
      },
      {
        label: "1/4 – 1/2 Truck",
        priceRange: "$225 – $425",
        description: "Small room cleanout, a handful of large items.",
      },
      {
        label: "3/4 – Full Truck",
        priceRange: "$450 – $650+",
        description: "Garage, full room, or multi-room cleanout.",
      },
    ],
  },

  whyChooseUs: [
    {
      title: "Local Family Business",
      description:
        "Born and raised in South Orange County — we treat every customer like a neighbor, because you usually are one.",
    },
    {
      title: "Upfront, Honest Pricing",
      description: "No hidden fees, no surprise charges. You approve the price before we lift a finger.",
    },
    {
      title: "We Do the Heavy Lifting",
      description: "Point, and it's gone. Our crew handles loading, hauling, and cleanup — you don't lift a thing.",
    },
    {
      title: "Responsible Disposal",
      description: "We donate and recycle whenever possible, keeping usable items out of the landfill.",
    },
  ],

  reviews: [
    {
      name: "Melissa R.",
      area: "Mission Viejo",
      rating: 5,
      text: "Called in the morning, they were at my house by early afternoon and cleared out my entire garage. Fast, friendly, and fair price.",
    },
    {
      name: "Dan T.",
      area: "Lake Forest",
      rating: 5,
      text: "Used them for an estate cleanout. Respectful, careful with the house, and did exactly what they quoted. Highly recommend.",
    },
    {
      name: "Priya K.",
      area: "Laguna Niguel",
      rating: 5,
      text: "Old couch and mattress gone in 20 minutes. Easy online booking, texted when they were on the way. Will use again.",
    },
    {
      name: "Steve M.",
      area: "Rancho Santa Margarita",
      rating: 5,
      text: "Great communication and reasonable pricing. They recycled what they could instead of just dumping everything.",
    },
  ],

  faqs: [
    {
      question: "How does junk removal pricing work?",
      answer:
        "Pricing is based on how much space your items take up in our truck, plus labor. We give you a free, no-obligation quote before any work begins — no surprises.",
    },
    {
      question: "Do I need to be present for the pickup?",
      answer:
        "Not necessarily — if items are accessible (garage, driveway, curb) we can often complete the job without you there. Just let us know when booking.",
    },
    {
      question: "What items can't you take?",
      answer:
        "We can't haul hazardous materials like paint, chemicals, or asbestos. Almost everything else — furniture, appliances, electronics, yard waste, construction debris — is fair game.",
    },
    {
      question: "How fast can you come out?",
      answer:
        "We offer same-day and next-day appointments across South Orange County in most cases, depending on your location and our schedule.",
    },
    {
      question: "Do you recycle or donate items?",
      answer:
        "Yes. We sort what we collect and donate usable items to local charities and recycle materials whenever possible, instead of sending everything to the landfill.",
    },
  ],

  beforeAfter: [
    { id: 1, label: "Garage Cleanout", image: "/imagesbefore-after/garage-cleanout.png" },,
    { id: 2, label: "Backyard Debris Removal", image: "/imagesbefore-after/backyard-debris-removal.png" },
  ],
};

export default business;
