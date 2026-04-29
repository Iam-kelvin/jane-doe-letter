import fs from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";

const folder = path.join(process.cwd(), "public", "generic");
const files = (await fs.readdir(folder)).filter((file) =>
  /\.(jpe?g|png|webp)$/i.test(file)
);

const out = {};

for (const file of files) {
  const buffer = await fs.readFile(path.join(folder, file));
  const key = `generic/${file}`;

  const blob = await put(key, buffer, {
    access: "public",
    contentType: file.toLowerCase().endsWith(".png")
      ? "image/png"
      : file.toLowerCase().endsWith(".webp")
        ? "image/webp"
        : "image/jpeg",
  });

  out[file] = blob.url;
  console.log(`${file} -> ${blob.url}`);
}

await fs.writeFile(
  path.join(process.cwd(), "src", "content", "generic-images.json"),
  `${JSON.stringify(out, null, 2)}\n`
);

console.log("\nSaved: src/content/generic-images.json");
