import fallbackItems from "../data/fallback/items.json";
import fallbackOffers from "../data/fallback/offers.json";
import itemsData from "../data/generated/items.json";
import offersData from "../data/generated/offers.json";
import { site } from "../config/site";
import { normalizeImageUrl } from "./images";
import type { Generated } from "./settings";
import type { Item, Offer } from "./types";

type Row = Record<string, string>;

const truthy = (value?: string) =>
  ["yes", "true", "1", "y"].includes((value ?? "").trim().toLowerCase());

function num(value?: string): number | undefined {
  const cleaned = (value ?? "").replace(/[^\d.]/g, "");
  if (!cleaned) return undefined;
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : undefined;
}

function isoDate(value: string | undefined, label: string): string | undefined {
  const v = (value ?? "").trim();
  if (!v) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  console.warn(`[offers] ${label} "${v}" is not YYYY-MM-DD. Ignored.`);
  return undefined;
}

function toItem(row: Row): Item | null {
  const name = row.name?.trim();
  if (!name) return null;

  return {
    name,
    category: (row.category ?? "").trim().toLowerCase(),
    price: num(row.price),
    unit: row.unit || undefined,
    image: normalizeImageUrl(row.image ?? "") || undefined,
    description: row.description || undefined,
    featured: truthy(row.featured),
    available: row.available ? truthy(row.available) : true,
  };
}

function toOffer(row: Row): Offer | null {
  const title = row.title?.trim();
  const price = num(row.price);
  if (!title || price === undefined) return null;

  return {
    title,
    price,
    oldPrice: num(row.old_price),
    unit: row.unit || undefined,
    image: normalizeImageUrl(row.image ?? "") || undefined,
    startDate: isoDate(row.start_date, `${title} start_date`),
    endDate: isoDate(row.end_date, `${title} end_date`),
    active: row.active ? truthy(row.active) : true,
  };
}

function load<T>(
  data: Generated,
  map: (row: Row) => T | null,
  fallback: T[],
): T[] {
  // ok = a sheet is linked and downloaded. Otherwise use demo data.
  if (!data.ok) return fallback;
  return data.rows.map(map).filter((entry): entry is T => entry !== null);
}

const allItems = load(itemsData as Generated, toItem, fallbackItems as Item[]);
const allOffers = load(offersData as Generated, toOffer, fallbackOffers as Offer[]);

const known = new Set(site.categories.map((c) => c.slug));
for (const item of allItems) {
  if (!known.has(item.category)) {
    console.warn(`[items] "${item.name}" has unknown category "${item.category}"`);
  }
}

const today = () => new Date().toISOString().slice(0, 10);

export function isCurrent(offer: Offer, now = today()): boolean {
  if (!offer.active) return false;
  if (offer.startDate && now < offer.startDate) return false;
  if (offer.endDate && now > offer.endDate) return false;
  return true;
}

export async function getItems(): Promise<Item[]> {
  return allItems.filter((item) => item.available);
}

export async function getFeatured(limit = 8): Promise<Item[]> {
  const items = await getItems();
  return items.filter((item) => item.featured).slice(0, limit);
}

export async function getOffers(limit?: number): Promise<Offer[]> {
  const current = allOffers.filter((offer) => isCurrent(offer));
  return limit ? current.slice(0, limit) : current;
}