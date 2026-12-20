import sharp from "sharp";

const [input, output] = process.argv.slice(2);

if (!input || !output) {
  console.error("Usage: node scripts/make-og.mjs <input> <output>");
  process.exit(1);
}

await sharp(input)
  .rotate()
  .resize(1200, 630, { fit: "cover", position: "attention" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(output);

console.log(`Wrote ${output}`);