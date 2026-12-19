import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const raw = path.join(root, "public/raw");
const muralsDir = path.join(root, "public/murals");
const printsDir = path.join(root, "public/prints");

fs.mkdirSync(muralsDir, { recursive: true });
fs.mkdirSync(printsDir, { recursive: true });

const max = 2048;

async function exportJpeg(srcName, dest, options = {}) {
  const src = path.join(raw, srcName);
  let pipeline = sharp(src).rotate();
  if (options.extract) pipeline = pipeline.extract(options.extract);
  pipeline = pipeline.resize({
    width: options.width ?? max,
    height: options.height ?? max,
    fit: "inside",
    withoutEnlargement: true,
  });
  await pipeline.jpeg({ quality: options.quality ?? 82, mozjpeg: true }).toFile(dest);
}

async function plaster(dest, width, height) {
  const noise = Buffer.alloc(width * height * 3);
  for (let i = 0; i < width * height; i += 1) {
    const n = 214 + Math.round((Math.random() - 0.5) * 18);
    const warm = n + 6;
    noise[i * 3] = Math.min(255, warm);
    noise[i * 3 + 1] = Math.min(255, n + 2);
    noise[i * 3 + 2] = Math.max(0, n - 8);
  }
  await sharp(noise, { raw: { width, height, channels: 3 } })
    .blur(0.6)
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(dest);
}

const muralExports = [
  ["585384_cf3f1a91203a458a8ccf0a0dee58626a~mv2.jpg", "mural-01.jpg"],
  ["585384_c009a34b8ca54d52a1634cdeaca98163~mv2.jpg", "mural-02.jpg"],
  ["585384_cfc9cf652549439f8f09003825292f28~mv2.jpg", "mural-03.jpg"],
  ["585384_f46ce2cf6a6c4f23a02f52789c660c42~mv2.jpg", "mural-04.jpg"],
  ["585384_3c9b54fa20c3473889386fa8c1a70315~mv2.jpg", "mural-05.jpg"],
  ["585384_0ea55d4328db4bebb5a4fca8023556cc~mv2.jpg", "mural-06.jpg"],
  ["585384_77bf2bf50cf645c2ae7fdf47cdac97c3~mv2.jpg", "mural-07.jpg"],
  ["585384_03479a7fc326496bb01c90e9824bbae8~mv2.jpg", "mural-08.jpg"],
  ["585384_9df8c267da4246bf88a9f498d7a7441a~mv2.jpg", "mural-09.jpg"],
  ["585384_51f7329f387d4803a5ca970997bc0583~mv2.jpg", "mural-10.jpg"],
  ["585384_eb70cc800de54115b8de6720ac447841~mv2.jpg", "mural-11.jpg"],
  ["585384_cd2846cb5c424925b51afa9785aecaf2~mv2.jpg", "mural-12.jpg"],
  ["585384_d25a3f82eb5a4b768829e392e8c24056~mv2.jpg", "mural-01-gallery-01.jpg"],
  ["585384_61ee194a641f4420890712a0f4bc4e55~mv2.jpg", "mural-01-gallery-02.jpg"],
  ["585384_cf3f1a91203a458a8ccf0a0dee58626a~mv2.jpg", "mural-01-after.jpg"],
  ["585384_19bd37de73f646479c6051e07bccad14~mv2.jpg", "mural-02-gallery-01.jpg"],
  ["585384_38a5469d3001419ab1d69c106de772fc~mv2.jpg", "mural-02-gallery-02.jpg"],
  ["585384_ee72ec0e46df4d3fae3ff0006bac90fa~mv2.jpg", "mural-02-gallery-03.jpg"],
  ["585384_c009a34b8ca54d52a1634cdeaca98163~mv2.jpg", "mural-02-after.jpg"],
  ["585384_9239bfd930b044a2b52e1b0c16e3e296~mv2.jpg", "mural-04-gallery-01.jpg"],
  ["585384_4a4d0717c2fb46b3a3cf893f9b563440~mv2.jpg", "mural-04-gallery-02.jpg"],
  ["585384_c737c537bc0c4c4c932f29e1b6c93503~mv2.jpg", "mural-04-gallery-03.jpg"],
  ["585384_f46ce2cf6a6c4f23a02f52789c660c42~mv2.jpg", "mural-04-after.jpg"],
  ["585384_49b2c0a302924d79b82c1d090a8ed52c~mv2.jpg", "process-01.jpg"],
  ["585384_ee72ec0e46df4d3fae3ff0006bac90fa~mv2.jpg", "process-02.jpg"],
  ["585384_5d77a0da99f34c04be8303c0eb5d93cc~mv2.jpg", "process-03.jpg"],
  ["585384_11e27e058a264105b8ee7fa064ba56fe~mv2.jpg", "process-04.jpg"],
  ["585384_cfc9cf652549439f8f09003825292f28~mv2.jpg", "mural-hero.jpg"],
];

for (const [src, dest] of muralExports) {
  await exportJpeg(src, path.join(muralsDir, dest));
}

await exportJpeg("0cec23_4be4f7783f0e447383c19cd77f78c2a4~mv2.jpg", path.join(root, "public/katie.jpg"), {
  width: 1600,
  height: 2048,
});
await exportJpeg("0cec23_4be4f7783f0e447383c19cd77f78c2a4~mv2.jpg", path.join(muralsDir, "about-portrait.jpg"), {
  width: 1600,
  height: 2048,
});

await sharp(path.join(muralsDir, "mural-01.jpg"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(muralsDir, "og-default.jpg"));

await plaster(path.join(muralsDir, "mural-01-before.jpg"), 1600, 1460);
await plaster(path.join(muralsDir, "mural-02-before.jpg"), 1600, 960);
await plaster(path.join(muralsDir, "mural-04-before.jpg"), 1440, 1440);

const printCrops = [
  ["585384_d25a3f82eb5a4b768829e392e8c24056~mv2.jpg", "print-01.jpg", { left: 280, top: 80, width: 980, height: 1220 }],
  ["585384_cfc9cf652549439f8f09003825292f28~mv2.jpg", "print-02.jpg", { left: 430, top: 180, width: 520, height: 650 }],
  ["585384_9239bfd930b044a2b52e1b0c16e3e296~mv2.jpg", "print-03.jpg", { left: 280, top: 620, width: 900, height: 1120 }],
  ["585384_38a5469d3001419ab1d69c106de772fc~mv2.jpg", "print-04.jpg", { left: 620, top: 280, width: 900, height: 1120 }],
  ["585384_3c9b54fa20c3473889386fa8c1a70315~mv2.jpg", "print-05.jpg", { left: 520, top: 80, width: 460, height: 575 }],
  ["585384_0ea55d4328db4bebb5a4fca8023556cc~mv2.jpg", "print-06.jpg", { left: 40, top: 40, width: 420, height: 525 }],
  ["585384_77bf2bf50cf645c2ae7fdf47cdac97c3~mv2.jpg", "print-07.jpg", { left: 280, top: 180, width: 780, height: 975 }],
  ["585384_51f7329f387d4803a5ca970997bc0583~mv2.jpg", "print-08.jpg", { left: 420, top: 220, width: 980, height: 1220 }],
];

for (const [src, dest, extract] of printCrops) {
  const meta = await sharp(path.join(raw, src)).metadata();
  const safe = {
    left: Math.max(0, Math.min(extract.left, (meta.width ?? extract.width) - 40)),
    top: Math.max(0, Math.min(extract.top, (meta.height ?? extract.height) - 40)),
    width: Math.min(extract.width, (meta.width ?? extract.width) - Math.max(0, extract.left)),
    height: Math.min(extract.height, (meta.height ?? extract.height) - Math.max(0, extract.top)),
  };
  await exportJpeg(src, path.join(printsDir, dest), { extract: safe, width: 1200, height: 1500 });
  await exportJpeg(src, path.join(printsDir, dest.replace(".jpg", "-detail.jpg")), {
    extract: {
      left: safe.left + Math.round(safe.width * 0.18),
      top: safe.top + Math.round(safe.height * 0.18),
      width: Math.round(safe.width * 0.64),
      height: Math.round(safe.height * 0.64),
    },
    width: 1200,
    height: 1500,
  });
}

console.log("assets exported");
