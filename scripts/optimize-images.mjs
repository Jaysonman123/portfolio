// Makes small WebP copies of the original photos for the website.
// Run `npm run images` after adding pictures to src/assets/{ojt,capstone,egov,project}.
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ASSETS = "src/assets";
const OUT = path.join(ASSETS, "web");
const SIZES = { thumb: 720, full: 1600 };
const IMAGE = /\.(png|jpe?g|webp)$/i;
const SINGLE_FILES = [
  "profile.jpg", "graduate.jpg", "bg2.jpg", "cert_asp.jpg", "isite_cpp.jpg",
  "isite_top.jpg", "python_3rd.jpg", "Egov_top_5.png", "cvsu_egov_award.jpg",
  // Learning journey: the still picture of each clip in web/video, and the clearest build photos
  ...["robot-car", "rfid-reader", "face-recognition", "ai-video", "game-automation", "scanwork",
    "IMG20250107163836", "IMG20250107164027", "IMG20250116212157"].map((name) => `journey/${name}.jpg`),
];

// Crop values are fractions of the picture: [left, top, right, bottom].
const cropBox = ({ width, height }, [left, top, right, bottom]) => ({
  left: Math.round(width * left),
  top: Math.round(height * top),
  width: Math.round(width * (right - left)),
  height: Math.round(height * (bottom - top)),
});

// Screenshots showing people's private details. These never go on the website.
const PRIVATE_FILES = new Set([
  "project/Clearance/images/Screenshot 2026-07-04 204328.png",
  "project/Clearance/images/Screenshot 2026-07-04 204334.png",
  "project/Clearance/images/Screenshot 2026-07-04 204342.png",
  "project/Clearance/images/Screenshot 2026-07-04 204348.png",
  "project/Incident/images/Screenshot 2026-06-01 155143.png",
  "project/Incident/images/Screenshot 2026-06-08 205931.png",
  "project/Incident/images/Screenshot 2026-06-12 113042.png",
  "project/Incident/images/Screenshot 2026-06-12 113502.png",
  "project/Incident/images/Screenshot 2026-06-12 120158.png",
  "project/Hris/images/Screenshot 2026-07-04 202747.png",
  "project/Mood/images/Messenger_creation_77279636-3B20-42B0-AFA7-E7A4075F6901.jpeg",
  "project/Mood/images/Messenger_creation_C4E68A06-04F6-4C97-8D63-8B3068D12135.jpeg",
]);

async function collect(dir) {
  const entries = await readdir(path.join(ASSETS, dir), { recursive: true, withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && IMAGE.test(e.name))
    .map((e) => path.relative(ASSETS, path.join(e.parentPath, e.name)))
    .filter((file) => !PRIVATE_FILES.has(file.replaceAll("\\", "/")));
}

const files = [...SINGLE_FILES, ...(await Promise.all(["ojt", "capstone", "egov", "project"].map(collect))).flat()];
let made = 0;

for (const file of files) {
  const source = path.join(ASSETS, file);
  const { mtimeMs } = await stat(source);
  for (const [size, width] of Object.entries(SIZES)) {
    const target = path.join(OUT, size, file.replace(IMAGE, ".webp"));
    const existing = await stat(target).catch(() => null);
    if (existing && existing.mtimeMs >= mtimeMs) continue;
    await mkdir(path.dirname(target), { recursive: true });
    await sharp(source).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
    made += 1;
  }
}

// Project card covers: cropped to the app itself, without browser tabs or the taskbar.
const COVER_SIZE = { width: 1400, height: 700 };
// The featured projects have a wider card
const WIDE = { width: 1400, height: 609, fit: "cover", position: "left top" };
const BROWSER = [0.035, 0.0985, 0.998, 0.942];
const COVERS = {
  flooddicontrol: ["flooddicontrol_cover.png", [0.08, 0, 0.92, 0.966]],
  scanwork: ["project/scanwork/images/1-home.png", [0, 0, 1, 1], WIDE],
  burrito: ["burrito_cover.png", [0, 0, 1, 1], WIDE],
  // Closer crops: the hackathon team, and the chatbot's mascot for the tall Highlights card
  "egov-team": ["egov/team.jpg", [0, 0.415, 1, 0.945], { width: 1100 }],
  // The medal and certificate, without the seats around them
  "cvsu-medal": ["cvsu_egov_award.jpg", [0, 0.3, 1, 0.795], { width: 1100 }],
  "burrito-welcome": ["project/burrito/images/day.png", [0.427, 0.12, 0.771, 0.52], { width: 660 }],
  lilyanz: ["web/full/project/lilyanz/images/hardware.webp", [0, 0.025, 1, 0.36], WIDE],
  Incident: ["project/Incident/images/Screenshot 2026-06-12 113001.png", [0, 0.032, 1, 0.98]],
  Clearance: ["project/Clearance/images/Screenshot 2026-07-04 203121.png", BROWSER],
  Hris: ["project/Hris/images/Screenshot 2026-07-04 202837.png", BROWSER],
  Qsystem: ["project/Qsystem/images/Screenshot 2026-07-04 154244.png", BROWSER],
  brgy: ["project/brgy/images/Screenshot 2026-02-03 200818.png", BROWSER],
  japan: ["project/japan/images/Screenshot 2026-02-03 203159.png", BROWSER],
  milktea: ["project/milktea/images/Screenshot 2026-02-03 203747.png", BROWSER],
};
await mkdir(path.join(OUT, "cover"), { recursive: true });

for (const [name, [file, crop, size]] of Object.entries(COVERS)) {
  const picture = sharp(path.join(ASSETS, file));
  await picture
    .extract(cropBox(await picture.metadata(), crop))
    .resize(size ?? { ...COVER_SIZE, fit: "cover", position: "left top" })
    .webp({ quality: 84 })
    .toFile(path.join(OUT, "cover", `${name}.webp`));
}

// The mood app is a phone app, so its cover shows three phone screens side by side.
const PHONES = ["65973008-E639-440F-BB9B-BC69802109DE", "634538D6-EF0A-4302-AF86-4935FE0F269E", "6ABC1CC6-41E2-483F-91CB-7B0E3082C770"];
const phone = { width: 330, height: 650 };
const mask = Buffer.from(`<svg width="${phone.width}" height="${phone.height}"><rect width="100%" height="100%" rx="30"/></svg>`);
const screens = await Promise.all(
  PHONES.map(async (id, i) => ({
    input: await sharp(path.join(ASSETS, `project/Mood/images/Messenger_creation_${id}.jpeg`))
      .resize({ ...phone, fit: "cover", position: "top" })
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toBuffer(),
    left: 145 + i * 390,
    top: 50,
  }))
);
await sharp({ create: { ...COVER_SIZE, channels: 3, background: "#292929" } })
  .composite(screens)
  .webp({ quality: 84 })
  .toFile(path.join(OUT, "cover", "Mood.webp"));

console.log(`${files.length} images checked, ${made} files written to ${OUT}`);
