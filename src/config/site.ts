import sheet from "./sheet.json";
import settingsData from "../data/generated/settings.json";
import { applySettings, type Generated } from "../lib/settings";

const base = {
  template: "shop",

  name: "Moses Enterprise",
  tagline: "Cold drinks, fair prices, delivered in Mukono",
  description:
    "Moses Enterprise in Mukono stocks whisky, rum, vodka, waragi, cognac and wine at fair prices. Order for pickup or delivery. 18+ only.",
  url: "https://example.com", // set to the live address after deploying

  currency: "UGX",

  theme: {
    brand: "#8a4b08",
    "brand-dark": "#5f3305",
    accent: "#f2b134",
    surface: "#faf6ef",
    ink: "#1f1a14",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Offers", href: "/offers" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  contact: {
    // international format, digits only, no + or spaces
    whatsapp: "256780689924",
    whatsappMessage: "Hi, I'd like to place an order.",
    phone: "+256 780 689 924",
    email: "", // ask the owner. Leave empty to hide it.
    address: "Mukono, Uganda", // add the street or landmark
    mapEmbedUrl: "",
  },

  // CONFIRM with the owner. These can be changed later in the sheet's Settings tab.
  hours: "Mon - Sun: 9am - 10pm",
  timezone: "Africa/Kampala",
  hoursWeekly: [
    ["09:00", "22:00"], // Sunday
    ["09:00", "22:00"], // Monday
    ["09:00", "22:00"], // Tuesday
    ["09:00", "22:00"], // Wednesday
    ["09:00", "22:00"], // Thursday
    ["09:00", "22:00"], // Friday
    ["09:00", "22:00"], // Saturday
  ] as ([string, string] | null)[],

  announcement: "",
  legalNote:
    "Alcohol is sold to persons aged 18 and above only. Please drink responsibly.",

  // bottles are tall, so show the whole bottle instead of cropping it
  productImageFit: "contain" as "contain" | "cover",

  seo: {
    schemaType: "LiquorStore",
    ogImage: "",
    openingHours: [] as string[],
    priceRange: "",
    noindex: true, // keep true until launch, then set to false
  },

  socials: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },

  sheet,

  hero: {
    eyebrow: "Drinks shop in Mukono",
    title: "Your favourite drinks, cold and ready",
    subtitle:
      "Whisky, rum, vodka, waragi, cognac and wine at fair prices. Collect from the shop or have it delivered in Mukono.",
    image: "/images/hero.jpg", 
  },

  // slug must match the "category" column in the sheet
  categories: [
    {
      slug: "whisky",
      title: "Whisky",
      blurb: "Blended and premium whiskies.",
      image: "/images/products/bond-7.jpg",
    },
    {
      slug: "rum",
      title: "Rum",
      blurb: "Spiced and gold rums.",
      image: "/images/products/captain-morgan-gold.jpg",
    },
    {
      slug: "vodka",
      title: "Vodka",
      blurb: "Smooth, clean and mixable.",
      image: "/images/products/smirnoff.jpg",
    },
    {
      slug: "waragi",
      title: "Waragi",
      blurb: "Uganda Waragi in every flavour.",
      image: "/images/products/uganda-waragi-original.jpg",
    },
    {
      slug: "cognac",
      title: "Cognac",
      blurb: "Fine cognac for special occasions.",
      image: "/images/products/hennessy-vsop.jpg",
    },
    {
      slug: "wine",
      title: "Wine & sherry",
      blurb: "Sherry and wines.",
      image: "/images/products/sherry.jpg",
    },
  ],

  delivery: {
    enabled: true,
    areas: ["Mukono Town", "Nearby areas on request"], // CONFIRM
    fee: "Depends on distance", // CONFIRM
    note: "Delivery to customers aged 18 and above only. ID may be requested.",
  },

  trust: [
    { title: "Genuine brands", text: "Stock bought from trusted suppliers." },
    { title: "Fair prices", text: "Honest prices with regular offers." },
    { title: "Fast delivery", text: "Quick delivery around Mukono." },
    { title: "18+ only", text: "We sell responsibly to adults only." },
  ],

  howToOrder: [
    {
      title: "Choose your drinks",
      text: "Browse the products and build your list, or just tell us what you need.",
    },
    {
      title: "We confirm",
      text: "We check stock, confirm the total and agree pickup or delivery.",
    },
    {
      title: "Collect or receive",
      text: "Pick up from the shop or receive your order at your door.",
    },
  ],
  orderNotice: "Orders are confirmed before delivery.",
    copy: {
    categoriesIntro:
      "Whisky, rum, vodka, waragi, cognac and wine. Pick a category to browse.",
    featuredEyebrow: "Customer favourites",
    featuredTitle: "Our best sellers",
    offersTitle: "Special prices on your favourites",
    // the grey example text inside the order form on the Contact page
    orderExample:
      "e.g.\n1 x Bond 7\n2 x Uganda Waragi Original\n1 x Smirnoff No. 21",
  },

    about: {
    eyebrow: "About us",
    title: "Good drinks. Fair prices.",
    paragraphs: [
      "We believe good moments deserve good drinks. From everyday favourites to special-occasion bottles, we stock whisky, rum, vodka, waragi, cognac and wine at fair prices.",
      "Our drinks are kept cold and ready, and our delivery brings your order to your doorstep fast. Browse the range, build your list, and we confirm your order before it leaves the shop.",
      "We sell happiness in bottles, and we sell it responsibly. Our drinks are for adults aged 18 and above only, and we may ask for ID. Please drink responsibly.",
    ],
    image: "/images/about.jpg",
    highlights: [
      {
        title: "Premium selection",
        text: "Trusted brands, from everyday favourites to special-occasion bottles.",
      },
      {
        title: "Fair prices",
        text: "Clear prices that we keep up to date on this site.",
      },
      {
        title: "Cold and fast",
        text: "Chilled drinks, with delivery to your doorstep.",
      },
    ],
  }, 

  testimonials: [] as { name: string; occasion: string; text: string }[],
};

export const site = applySettings(base, settingsData as Generated);

export type Site = typeof base;