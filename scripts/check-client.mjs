import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const source = await read("../src/config/site.ts");
const sheet = JSON.parse(await read("../src/config/sheet.json"));

const problems = [];
const expect = (ok, message) => {
  if (!ok) problems.push(message);
};

expect(!source.includes("FreshMart"), "Business name is still the demo name");
expect(!source.includes("example.com"), "url or email still uses example.com");
expect(!source.includes("256700000000"), "WhatsApp number is still the placeholder");
expect(!source.includes("+256 700 000 000"), "Phone number is still the placeholder");
expect(
  !source.includes("Replace this with the owner"),
  "About text is still the placeholder",
);
expect(!source.includes("/demo/"), "Config still points at demo photos (/demo/...)");
expect(
  sheet.itemsCsvUrl && sheet.offersCsvUrl && sheet.settingsCsvUrl,
  "sheet.json is missing one or more published CSV links",
  !/noindex:\s*true/.test(source),
  "seo.noindex is still true, so Google will not list this site",
);

if (problems.length === 0) {
  console.log("Looks ready: no placeholder content found.");
} else {
  console.log("Not ready for a client yet:\n");
  for (const problem of problems) console.log(`  - ${problem}`);
  console.log(
    "\nIf the Settings tab in the sheet supplies the phone or WhatsApp, you can ignore those two lines.",
  );
  process.exitCode = 1;
}