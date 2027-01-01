/**
 * Measures the letters of every display face, and how each pair is kerned, so a shop's name can be
 * sized to fill its line exactly. Run it after adding a face: node scripts/type/measure.ts.
 */
import { writeFile } from "node:fs/promises";
import { chromium, type Browser } from "playwright-core";
import { faces, type Faces } from "../../src/story/faces.ts";
import { fonts } from "../../src/fonts.ts";

const KEYBOARD = Array.from({ length: 95 }, (_, index) => String.fromCharCode(32 + index)).join("");
const ACCENTED = "¡¿ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØÙÚÛÜÝàáâãäåæçèéêëìíîïñòóôõöøùúûüýÿœŒšŠžŽ‘’“”–—";
/** Smaller kerning than this, in thousandths of the type size, can't be seen. */
const VISIBLE_KERN = 4;

export interface LetterWidths {
  letters: number[];
  /** The gap each letter leaves on its left and on its right. A swash that sticks out is negative. */
  lefts: number[];
  rights: number[];
  /** Only pairs that are kerned: "AV" moves closer by 60 thousandths of the type size. */
  pairs: Record<string, number>;
}

function stylesheet(display: Faces["display"]): { family: string; url: string } {
  const font = fonts.find(({ cssVariable }) => cssVariable === `--font-${display}`);
  if (!font) throw new Error(`${display} is not in src/fonts.ts`);
  const axes = { ...font.options?.experimental.variableAxis, wght: [String(font.weights[0])] };
  const names = Object.keys(axes).sort();
  const values = names.map((name) => axes[name as keyof typeof axes]?.[0]);
  const query = `${font.name.replaceAll(" ", "+")}:${names.join(",")}@${values.join(",")}`;
  return { family: font.name, url: `https://fonts.googleapis.com/css2?family=${query}` };
}

async function measure(browser: Browser, { display, weight }: Faces): Promise<LetterWidths> {
  const { family, url } = stylesheet(display);
  const page = await browser.newPage();
  await page.setContent(`<link rel="stylesheet" href="${url}"><p>x</p>`, { waitUntil: "load" });
  const widths = await page.evaluate(
    async ([font, keyboard, accented, visible]) => {
      await document.fonts.load(font, keyboard + accented);
      if (!document.fonts.check(font)) throw new Error(`${font} did not load`);
      const pen = document.createElement("canvas").getContext("2d");
      if (!pen) throw new Error("No canvas");
      pen.font = font;
      const width = (text: string) => pen.measureText(text).width;
      const single = new Map([...keyboard].map((letter) => [letter, width(letter)]));
      const pairs = [...keyboard].flatMap((first) =>
        [...keyboard].flatMap((second) => {
          const apart = (single.get(first) ?? 0) + (single.get(second) ?? 0);
          const kern = Math.round(width(first + second) - apart);
          return Math.abs(kern) < visible ? [] : [[first + second, kern] as const];
        }),
      );
      const drawn = [...keyboard, ...accented].map((letter) => pen.measureText(letter));
      return {
        letters: drawn.map((letter) => Math.round(letter.width)),
        lefts: drawn.map((letter) => Math.round(-letter.actualBoundingBoxLeft)),
        rights: drawn.map((letter) => Math.round(letter.width - letter.actualBoundingBoxRight)),
        pairs: Object.fromEntries(pairs),
      };
    },
    [`${weight} 1000px "${family}"`, KEYBOARD, ACCENTED, VISIBLE_KERN] as const,
  );
  await page.close();
  return widths;
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  const measured = await Promise.all(
    Object.entries(faces).map(async ([id, face]) => [id, await measure(browser, face)] as const),
  );
  const file = { order: KEYBOARD + ACCENTED, faces: Object.fromEntries(measured) };
  await writeFile("src/story/letter-widths.json", `${JSON.stringify(file)}\n`);
  process.stdout.write(`Measured ${measured.length} faces\n`);
} finally {
  await browser.close();
}
