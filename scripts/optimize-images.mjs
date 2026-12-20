import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const MAX_WIDTH = 1400;
const folders = process.argv.slice(2);
const targets = folders.length ? folders : ["public/demo", "public/images"];
const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

let saved = 0;

for (const folder of targets) {
  let files;
  try {
    files = await readdir(folder);
  } catch {
    continue; // folder does not exist
  }

  for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;

    const full = path.join(folder, file);
    const before = (await stat(full)).size;
    const image = sharp(await readFile(full))
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true });

    const output = /\.png$/i.test(file)
      ? await image.png({ compressionLevel: 9 }).toBuffer()
      : await image.jpeg({ quality: 80, mozjpeg: true }).toBuffer();

    if (output.length < before) {
      await writeFile(full, output);
      saved += before - output.length;
      console.log(`${full}: ${kb(before)} -> ${kb(output.length)}`);
    } else {
      console.log(`${full}: already small (${kb(before)})`);
    }
  }
}

console.log(`\nSaved ${kb(saved)} in total.`);