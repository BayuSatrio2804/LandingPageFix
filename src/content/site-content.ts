import type { SiteContent } from "@/types/site";

export const siteContent: SiteContent = {
  navigation: [
    { label: "About", href: "#about" },
    { label: "Our Fleet", href: "#flight" },
    { label: "Advantages", href: "#benefits" },
    { label: "Global", href: "#global" },
  ],
  hero: {
    leftTitle: "We are movement",
    rightTitle: "We are distinction",
    kicker: "Your freedom to enjoy life",
    description:
      "Every flight is designed around your comfort, time, and ambitions — so you can focus on what truly matters, while we take care of everything else.",
  },
  about: {
    statement:
      "Jesko Jets® is a private aviation operator with over 5,000 missions completed across 150+ countries. From international executives to global industries, our clients trust us to deliver on time, every time.",
    features: [
      {
        title: "Direct Access to Private Travel",
        description:
          "Fly beyond boundaries with Jesko Jets. Our global operations ensure seamless, personalized travel experiences — from the first call to landing. Every journey is tailored to your comfort, privacy, and schedule.",
      },
      {
        title: "Your Freedom to Enjoy Life",
        description:
          "We value your time above all. Jesko Jets gives you the freedom to live, work, and relax wherever life takes you — without compromise.",
      },
      {
        title: "Precision and Excellence",
        description:
          "Each detail of your flight — from route planning to in-flight service — reflects our dedication to perfection. Our crew and fleet meet the highest global standards, ensuring reliability in every mission.",
      },
      {
        title: "Global Reach, Personal Touch",
        description:
          "With access to destinations in over 150 countries, Jesko Jets brings the world closer to you. Our experts manage every aspect of your flight, guaranteeing a smooth and effortless journey.",
      },
    ],
  },
  aircraft: {
    eyebrow: "Fly the Legacy",
    title: "Fly in Luxury",
    model: "GULFSTREAM 650ER",
    subtitle: "Luxury that moves with you",
    description:
      "Featuring wings designed to minimize anything that could disrupt its natural aerodynamic balance, and powered by high-thrust Rolls-Royce BR725 AI-12 engines, the Gulfstream G650 is engineered for exceptional range and top-end speed.",
    detailTitle: "Ultra-long-range Aircraft",
    detailEyebrow: "DIRECT ACCESS TO PRIVATE TRAVEL",
    detailDescription:
      "A true time-saving machine it brings Tokyo and New York an hour closer, and at 92% of the speed of sound, it can circle the globe with just a single stop.",
    stats: [
      { label: "MAXIMUM OPERATING RANGE", value: "11,263 KM" },
      { label: "SPEED", value: "480 KNOTS" },
      { label: "PASSENGER CAPACITY", value: "UP TO 12 SEATS (+1 CABIN SERVER)" },
      { label: "ENDURANCE", value: "14 HRS (MAXIMUM FOR EUROPEAN BASED AIRCRAFT)" },
      { label: "BAGGAGE CAPACITY", value: "5.52 M", unitPower: "3" },
      { label: "CRUISING ALTITUDE", value: "15,544 M" },
      { label: "CABIN LENGTH", value: "14.05 M", unitPower: "2" },
      { label: "CABIN WIDTH", value: "2.49 M", unitPower: "2" },
      { label: "CABIN HEIGHT", value: "1.92 M", unitPower: "2" },
    ],
  },
  benefits: [
    {
      title: "Pets",
      description:
        "Traveling with pets on a private jet means comfort and peace of mind for both owners and their companions. Our dedicated team ensures seamless arrangements, from documentation and safety to onboard care, so that your pet enjoys the same level of attention and luxury as you do. Every detail is managed to create a stress-free and enjoyable journey for everyone on board.",
      media: "/assets/benefits/pets.webp",
      alt: "Pets",
    },
    {
      title: "24/7 availability",
      description:
        "Our team is available around the clock to handle any request, no matter the time zone or urgency. From last-minute flight arrangements to personalized services, we provide seamless support whenever you need it. With us, assistance is never more than a call away.",
      media: "/assets/benefits/availability.webp",
      alt: "24/7 availability",
    },
    {
      title: "Onboard services",
      description:
        "Every flight is tailored with a range of personalized onboard services designed to elevate your journey. From fine dining and curated entertainment to attentive crew and seamless connectivity, every detail is arranged to ensure maximum comfort and enjoyment in the air.",
      media: "/assets/benefits/onboard-services.webp",
      alt: "Onboard services",
    },
    {
      title: "Efficient",
      description:
        "Efficiency is at the core of every flight we operate. From optimized routes and streamlined procedures to quick boarding and smooth ground handling, we make sure your time is always used wisely. The result is a seamless journey that gets you where you need to be, faster and without compromise.",
      media: "/assets/benefits/efficient.webp",
      alt: "Efficient",
    },
  ],
  flightData: {
    countries: "174",
    base: "DUBAI, UAE",
  },
  global: {
    title: "Fly anywhere",
    cities: [
      "Hong Kong", "Zurich", "Nice", "Lagos", "Bangkok", "Tokyo", "Mykonos",
      "Melbourne", "Milan", "Seoul", "Paris", "Shanghai", "Riyadh", "Singapore",
      "São Paulo", "Toronto", "London", "New York", "Cape Town", "Marrakech",
      "Dubai", "Sydney", "Doha", "Los Angeles", "Abu Dhabi", "Mexico City",
      "Cairo", "Geneva", "Tel Aviv", "Miami", "Berlin",
    ].map((name) => ({ name })),
    factTitle: "5K+ flights",
    factLabel: "SUCCESSFULLY ARRANGED",
    factDescription:
      "Each journey reflects years of expertise, precision, and trust. From last-minute charters to intercontinental business routes — Jesko Jets ensures safety, discretion, and excellence in every flight.",
  },
  contact: {
    statement: "Fly anywhere with total comfort and control",
    email: "info@jeskojets.com",
    phoneLabel: "+971 54 432 5050",
    phoneHref: "tel:+971544325050",
    privacyHref:
      "https://cdn.prod.website-files.com/68b57ef5ef86011d9b251e8e/68f25966263ae17c99ef6f66_Privacy%20Policy.pdf",
    agencyHref:
      "https://thefirstthelast.agency/?utm_source=jeskojets&utm_medium=article&utm_campaign=promo",
  },
};

