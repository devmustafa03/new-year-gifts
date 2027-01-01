import { chromium } from "playwright-core";
import type { Picture } from "./commons.ts";

const escape = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");

/** One image with every candidate picture numbered, so they can be judged by eye in one look. */
export async function saveContactSheet(pictures: readonly Picture[], file: string): Promise<void> {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ viewport: { width: 1500, height: 900 } });
    const cells = pictures
      .map(
        ({ thumb, title }, index) =>
          `<figure><img src="${escape(thumb)}"><figcaption><b>${index + 1}</b> ${escape(title.slice(0, 60))}</figcaption></figure>`,
      )
      .join("");
    await page.setContent(
      `<style>body{margin:8px;display:grid;grid-template-columns:repeat(5,1fr);gap:8px;font:15px/1.2 sans-serif}
       figure{margin:0}img{width:100%;height:215px;object-fit:contain;background:#ddd}b{font-size:20px}</style>${cells}`,
      { waitUntil: "load", timeout: 40_000 },
    );
    await page.screenshot({ path: file, fullPage: true, type: "jpeg", quality: 72 });
  } finally {
    await browser.close();
  }
}
