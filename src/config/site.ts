import sheet from "./sheet.json";
import settingsData from "../data/generated/settings.json";
import { applySettings, type Generated } from "../lib/settings";

const base = {
  template: "shop", // "cakes" | "shop"

  name: "FreshMart Supermarket",
  tagline: "Fresh groceries, fair prices, close to home",
  description:
    "Your neighbourhood supermarket for fresh produce, groceries, drinks and household essentials. Order by WhatsApp and get it delivered.",
  url: "https://shop-demo-dcd.pages.dev",

  currency: "UGX", // change per client

  // Brand colours: override per client, no component edits needed
  theme: {
    brand: "#1f7a4d",
    "brand-dark": "#155c39",
    accent: "#ffb703",
    surface: "#f6faf4",
    ink: "#14261c",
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
    whatsapp: "256700000000",
    whatsappMessage: "Hi, I'd like to place an order.",
    phone: "+256 700 000 000",
    email: "hello@example.com",
    address: "Main Street, Town Centre",
    mapEmbedUrl: "", // Google Maps → Share → Embed a map → copy the src="..." URL
  },

  hours: "Mon - Sat: 7am - 9pm, Sun: 8am - 8pm",
    timezone: "Africa/Kampala", // change per client (IANA name)
  hoursWeekly: [
    ["08:00", "20:00"], // Sunday
    ["07:00", "21:00"], // Monday
    ["07:00", "21:00"], // Tuesday
    ["07:00", "21:00"], // Wednesday
    ["07:00", "21:00"], // Thursday
    ["07:00", "21:00"], // Friday
    ["07:00", "21:00"], // Saturday
  ] as ([string, string] | null)[],
  announcement: "", // set from the sheet, e.g. "Closed Monday for the holiday"


  seo: {
    schemaType: "GroceryStore", // or "Store" / "Bakery"
    ogImage: "/demo/og.jpg",
    openingHours: [] as string[],
    priceRange: "",
    noindex: true, // demos stay hidden from Google. Set to false for a real client.
  },

  socials: {
    instagram: "",
    facebook: "",
    tiktok: "",
  },

  // Google Sheet published as CSV (set up in step 3)
  sheet,

  hero: {
    eyebrow: "Fresh every morning",
    title: "Everything you need, fresh and close to home",
    subtitle:
      "Quality groceries, fair prices and friendly service. Visit us or send your list on WhatsApp and we will deliver.",
    image: "/demo/hero.jpg",
  },

  // slug must match the "category" column in the sheet
  categories: [
    {
      slug: "fresh",
      title: "Fresh produce",
      blurb: "Fruit and vegetables, picked fresh.",
      image: "/demo/cat-fresh.jpg",
    },
    {
      slug: "groceries",
      title: "Groceries",
      blurb: "Pantry staples for every kitchen.",
      image: "/demo/cat-groceries.jpg",
    },
    {
      slug: "drinks",
      title: "Drinks",
      blurb: "Juices, sodas and bottled water.",
      image: "/demo/cat-drinks.jpg",
    },
    {
      slug: "household",
      title: "Household",
      blurb: "Cleaning and everyday essentials.",
      image: "/demo/cat-household.jpg",
    },
  ],

  delivery: {
    enabled: true,
    areas: ["Town Centre", "Riverside", "Hillview"],
    fee: "From 3,000",
    note: "Free delivery on orders over 100,000.",
  },

  trust: [
    { title: "Fresh every morning", text: "Produce delivered daily, never stale." },
    { title: "Fair everyday prices", text: "Honest prices with weekly offers." },
    { title: "Fast local delivery", text: "Send your list and we bring it to you." },
    { title: "Friendly service", text: "Real people who know their shop." },
  ],

  howToOrder: [
    {
      title: "Send your list",
      text: "Message us your shopping list on WhatsApp, or call the shop.",
    },
    {
      title: "We pack and confirm",
      text: "We check availability, confirm the total and pack your order.",
    },
    {
      title: "Pick up or delivery",
      text: "Collect from the shop or have it delivered to your door.",
    },
  ],
  orderNotice: "Orders are packed within the hour during opening times.",

  about: {
    eyebrow: "Our story",
    title: "Your neighbourhood shop",
    paragraphs: [
      "Welcome to Tuyishime Shop — your one-stop online store for quality products at affordable prices.",
      "We make shopping simple, fast, and reliable with secure checkout and quick delivery.",
    ],
    image: "/demo/about.jpg",
    highlights: [
      {
        title: "Locally run",
        text: "Owned and run by people from the neighbourhood.",
      },
      {
        title: "Quality first",
        text: "We check every delivery before it reaches the shelf.",
      },
      {
        title: "Always improving",
        text: "Tell us what you want us to stock and we will try.",
      },
    ],
  },

  // Use [] if the client has no real reviews yet. The section hides itself.
  testimonials: [] as { name: string; occasion: string; text: string }[],
};

export const site = applySettings(base, settingsData as Generated);

export type Site = typeof base;