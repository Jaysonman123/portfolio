// Every picture has a small "thumb" and a larger "full" WebP copy (see scripts/optimize-images.mjs).
const thumbs = import.meta.glob("../assets/web/thumb/**/*.webp", { eager: true, import: "default", query: "?url" });
const fulls = import.meta.glob("../assets/web/full/**/*.webp", { eager: true, import: "default", query: "?url" });

const covers = import.meta.glob("../assets/web/cover/*.webp", { eager: true, import: "default", query: "?url" });

const toImage = (thumbPath) => ({
  thumb: thumbs[thumbPath],
  full: fulls[thumbPath.replace("/thumb/", "/full/")],
});

export const image = (name) => toImage(`../assets/web/thumb/${name}.webp`);

export const imagesIn = (folder) =>
  Object.keys(thumbs)
    .filter((key) => key.startsWith(`../assets/web/thumb/${folder}/`))
    .map(toImage);

export const coverFor = (folder) => covers[`../assets/web/cover/${folder}.webp`];
