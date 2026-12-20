
type Row = Record<string, string>;
export type Generated = { ok: boolean; rows: Row[] };

interface Overridable {
  contact: { phone: string; whatsapp: string; email: string; address: string };
  hours: string;
  hoursWeekly: ([string, string] | null)[];
  delivery: { enabled: boolean; areas: string[]; fee: string; note: string };
  announcement: string;
}

const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOURS_PATTERN = /^(\d{1,2}):([0-5]\d)\s*-\s*(\d{1,2}):([0-5]\d)$/;

const yes = (value?: string) =>
  ["yes", "true", "1", "y"].includes((value ?? "").trim().toLowerCase());

function readSettings(data: Generated): Record<string, string> {
  const out: Record<string, string> = {};
  if (!data.ok) return out;
  for (const row of data.rows) {
    const key = (row.key ?? "").trim().toLowerCase();
    const value = (row.value ?? "").trim();
    if (key && value) out[key] = value;
  }
  return out;
}

function shortTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const minutes = m ? `:${String(m).padStart(2, "0")}` : "";
  return `${h % 12 || 12}${minutes}${h >= 12 ? "pm" : "am"}`;
}

export function describeHours(weekly: ([string, string] | null)[]): string {
  const order = [1, 2, 3, 4, 5, 6, 0]; // Monday first
  const groups: { days: number[]; value: string }[] = [];

  for (const day of order) {
    const hours = weekly[day];
    const value = hours
      ? `${shortTime(hours[0])} - ${shortTime(hours[1])}`
      : "Closed";
    const last = groups[groups.length - 1];
    if (last && last.value === value) last.days.push(day);
    else groups.push({ days: [day], value });
  }

  return groups
    .map((group) => {
      const first = DAY_NAMES[group.days[0]];
      const last = DAY_NAMES[group.days[group.days.length - 1]];
      const days =
        group.days.length === 1
          ? first
          : group.days.length === 2
            ? `${first}, ${last}`
            : `${first} - ${last}`;
      return `${days}: ${group.value}`;
    })
    .join(", ");
}

export function applySettings<T extends Overridable>(
  base: T,
  data: Generated,
): T {
  const s = readSettings(data);
  const next = structuredClone(base);

  if (s.phone) next.contact.phone = s.phone;
  if (s.whatsapp) next.contact.whatsapp = s.whatsapp.replace(/\D/g, "");
  if (s.email) next.contact.email = s.email;
  if (s.address) next.contact.address = s.address;

  let weeklyChanged = false;
  DAY_KEYS.forEach((day, index) => {
    const value = s[`hours_${day}`];
    if (!value) return;

    if (value.toLowerCase() === "closed") {
      next.hoursWeekly[index] = null;
      weeklyChanged = true;
      return;
    }

    const match = value.match(HOURS_PATTERN);
    if (!match) {
      console.warn(
        `[settings] hours_${day} "${value}" should look like 07:00-21:00 or "closed". Ignored.`,
      );
      return;
    }
    const pad = (h: string, m: string) => `${h.padStart(2, "0")}:${m}`;
    next.hoursWeekly[index] = [pad(match[1], match[2]), pad(match[3], match[4])];
    weeklyChanged = true;
  });

  if (s.hours_text) next.hours = s.hours_text;
  else if (weeklyChanged) next.hours = describeHours(next.hoursWeekly);

  if (s.delivery_enabled) next.delivery.enabled = yes(s.delivery_enabled);
  if (s.delivery_fee) next.delivery.fee = s.delivery_fee;
  if (s.delivery_note) next.delivery.note = s.delivery_note;
  if (s.delivery_areas) {
    next.delivery.areas = s.delivery_areas
      .split(",")
      .map((area) => area.trim())
      .filter(Boolean);
  }

  if (s.announcement) next.announcement = s.announcement;

  return next;
}