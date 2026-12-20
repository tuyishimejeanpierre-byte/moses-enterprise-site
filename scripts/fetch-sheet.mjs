import { mkdir, readFile, writeFile } from "node:fs/promises";

const soft = process.argv.includes("--soft");
const outDir = new URL("../src/data/generated/", import.meta.url);
const sheet = JSON.parse(
  await readFile(new URL("../src/config/sheet.json", import.meta.url), "utf8"),
);

function parseCsv(input) {
  const text = input.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];

    if (inQuotes) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      rows.push(row);
      row = [];
    } else {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const nonEmpty = rows.filter((r) => r.some((cell) => cell.trim() !== ""));
  const [header, ...data] = nonEmpty;
  if (!header) return [];

  const keys = header.map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
  return data.map((r) =>
    Object.fromEntries(keys.map((key, i) => [key, (r[i] ?? "").trim()])),
  );
}

async function download(url) {
  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const text = await response.text();
      if (text.trimStart().startsWith("<")) {
        throw new Error(
          "received a web page, not CSV. Check the tab is published as CSV",
        );
      }
      return text;
    } catch (error) {
      lastError = error;
    } finally {
      clearTimeout(timer);
    }
  }
  throw lastError;
}

await mkdir(outDir, { recursive: true });

const targets = [
  ["items", sheet.itemsCsvUrl],
  ["offers", sheet.offersCsvUrl],
  ["settings", sheet.settingsCsvUrl],
];

const failures = [];

for (const [name, url] of targets) {
  const file = new URL(`${name}.json`, outDir);

  if (!url) {
    await writeFile(file, JSON.stringify({ ok: false, rows: [] }));
    console.log(`[sheet] ${name}: no link set, using demo data`);
    continue;
  }

  try {
    const rows = parseCsv(await download(url));
    await writeFile(file, JSON.stringify({ ok: true, rows }, null, 2));
    console.log(`[sheet] ${name}: ${rows.length} rows`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);

    let kept = false;
    try {
      kept = JSON.parse(await readFile(file, "utf8")).ok === true;
    } catch {
      // no previous copy
    }
    if (!kept) await writeFile(file, JSON.stringify({ ok: false, rows: [] }));

    console.warn(
      `[sheet] ${name}: FAILED (${error.message})${kept ? ", kept previous copy" : ""}`,
    );
  }
}

if (failures.length > 0 && !soft) {
  console.error(
    "\n[sheet] Could not load the Google Sheet, so the build was stopped to avoid publishing old or demo data.\n  " +
      failures.join("\n  "),
  );
  process.exit(1);
}