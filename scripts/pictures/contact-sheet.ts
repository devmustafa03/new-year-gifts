import { chromium } from "playwright-core";
import { mapPool } from "../shops/map-pool.ts";
import { download, type Picture } from "./commons.ts";

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

/** One image with every candidate picture numbered, so they can be judged by eye in one look. */
export async function saveContactSheet(pictures: readonly Picture[], file: string): Promise<void> {
  // Two at a time, which is what Wikimedia allows a program. A browser would ask for all at once.
  const previews = await mapPool(pictures, 2, ({ thumb }) =>
    download(thumb).then(
      (image) => `data:image/jpeg;base64,${image.toString("base64")}`,
      () => "",
    ),
  );
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 1500, height: 900 } });
    const cells = pictures
      .map(
        ({ title }, index) =>
          `<figure><img src="${previews[index] ?? ""}"><figcaption><b>${index + 1}</b> ${escape(title.slice(0, 56))}</figcaption></figure>`,
      )
      .join("");
    await page.setContent(
      `<style>body{margin:8px;display:grid;grid-template-columns:repeat(6,1fr);gap:8px;font:13px/1.2 sans-serif}
       figure{margin:0}img{width:100%;height:180px;object-fit:contain;background:#ddd}b{font-size:20px}</style>${cells}`,
      { waitUntil: "load", timeout: 40_000 },
    );
    await page.screenshot({ path: file, fullPage: true, type: "jpeg", quality: 72 });
  } finally {
    await browser.close();
  }
}

/** The same pictures in words, in the same order, with the id that save.ts needs. */
export const listPictures = (pictures: readonly Picture[]) =>
  pictures
    .map(
      ({ id, title, width, height, licence, creator, taken, about }, index) =>
        `${index + 1}. [${id}] ${title}. ${width}x${height}, ${licence}, ${creator.slice(0, 50)}, ${taken.slice(0, 10)}. ${about.slice(0, 140)}`,
    )
    .join("\n");
