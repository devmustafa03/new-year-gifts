import type { Page } from "playwright-core";
import sharp from "sharp";
import { contrast } from "../../src/story/colour.ts";
import type { Screens } from "./screens.ts";

/** Runs in the page, so it can't use anything from outside itself. */
async function faultsInPage(): Promise<string[]> {
  const MOST_LINES = 2;
  const LEAST_SHOWN = 0.35;
  const SLACK = 3;
  const page = document.documentElement;
  const quote = (element: Element) =>
    `"${(element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 44)}"`;
  const faults: string[] = [];

  const sideways = page.scrollWidth - page.clientWidth;
  if (sideways > 0) faults.push(`scrolls sideways by ${sideways} px`);

  const textIn = (element: Element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range;
  };
  for (const heading of document.querySelectorAll("main :is(h2, h3, .title), footer h2")) {
    const tops = [...textIn(heading).getClientRects()].map(({ top }) => top).sort((a, b) => a - b);
    const lines = tops.filter((top, index) => top - (tops[index - 1] ?? -Infinity) > SLACK).length;
    if (lines > MOST_LINES) faults.push(`${lines} lines: ${quote(heading)}`);
  }
  // The check of flowing words further down leaves pinned sections out, but their titles stay put too.
  for (const line of document.querySelectorAll("main :is(h2, h2 + p)")) {
    const { left, right } = textIn(line).getBoundingClientRect();
    if (left < 0 || right > page.clientWidth) faults.push(`runs off the screen: ${quote(line)}`);
  }

  const isPainted = (element: Element) =>
    element.matches("img, svg, video") ||
    !/^(transparent|rgba\(.*, 0\))$/.test(getComputedStyle(element).backgroundColor);
  const coversOf = (element: Element) =>
    [...textIn(element).getClientRects()].flatMap(({ left, right, top, bottom }) =>
      [left + SLACK, (left + right) / 2, right - SLACK].flatMap((x) => {
        const stack = document.elementsFromPoint(x, (top + bottom) / 2);
        const own = stack.findIndex((one) => one.contains(element) || element.contains(one));
        return stack.slice(0, Math.max(0, own)).filter(isPainted);
      }),
    );
  // Otherwise the page leaves out whatever lets the pointer through, a title for one.
  const everything = document.createElement("style");
  everything.textContent = "* { pointer-events: auto !important }";
  document.head.append(everything);
  const inSight = [...document.querySelectorAll("main *")].filter(
    (element) =>
      [...element.childNodes].some(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      ) &&
      !element.closest("svg, [aria-hidden=true], .sr-only") &&
      element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
      element.getBoundingClientRect().top < window.innerHeight,
  );
  for (const element of inSight) {
    const [cover] = coversOf(element);
    if (cover) {
      const what = `<${cover.localName} class="${cover.getAttribute("class") ?? ""}">`;
      faults.push(`covered by ${what} ${quote(cover)}: ${quote(element)}`);
    }
  }
  everything.remove();
  // Further down, pinned words may pass over others. On the first screen nothing may touch.
  const blocks = [...new Set(inSight.map((element) => element.closest("h1, p, a, li") ?? element))];
  for (const [index, one] of blocks.entries()) {
    for (const other of blocks.slice(index + 1)) {
      if (one.contains(other) || other.contains(one)) continue;
      const [a, b] = [one.getBoundingClientRect(), other.getBoundingClientRect()];
      const wide = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const high = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (wide > SLACK && high > SLACK) {
        faults.push(`touching on the first screen: ${quote(one)} and ${quote(other)}`);
      }
    }
  }
  const button = document.querySelector("main .button");
  if (button && button.getBoundingClientRect().bottom > window.innerHeight) {
    faults.push(`below the first screen: ${quote(button)}`);
  }

  for (const image of document.images) image.loading = "eager";
  await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));

  for (const image of document.images) {
    const { width, height } = image.getBoundingClientRect();
    if (!image.complete || image.naturalWidth === 0) faults.push(`no picture: ${image.alt}`);
    else if (image.closest(".picture") && width > 0) {
      const shape = width / height;
      const taken = image.naturalWidth / image.naturalHeight;
      const shown = Math.min(shape / taken, taken / shape);
      if (shown < LEAST_SHOWN)
        faults.push(`only ${Math.round(shown * 100)}% shows of: ${image.alt}`);
    }
  }

  // Words that flow with the page. Pinned and floating ones are meant to pass over things.
  const floats = (element: Element | null): boolean =>
    element !== null &&
    (/sticky|absolute|fixed/.test(getComputedStyle(element).position) ||
      floats(element.parentElement));
  const words = [...document.querySelectorAll("main *, footer *")].flatMap((element) => {
    const hasWords = [...element.childNodes].some(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
    );
    if (!hasWords || element.closest("svg, [aria-hidden=true], .sr-only") || floats(element)) {
      return [];
    }
    const { left, right, width } = textIn(element).getBoundingClientRect();
    const style = getComputedStyle(element);
    // Large type is set tighter than its own line boxes, so its height comes from the element, or
    // from the whole name where its two halves share a line.
    const block = style.display === "inline" ? (element.closest("h1") ?? element) : element;
    const { top, bottom, height } = block.getBoundingClientRect();
    // The page moves its largest lines out by the blank edge of their first letter.
    const blank = Number(style.getPropertyValue("--lead")) * Number.parseFloat(style.fontSize);
    const box = { left: left + blank, right, top, bottom, height };
    return width > 0 && height > 0 ? [{ element, box }] : [];
  });
  for (const { element, box } of words) {
    if (box.left < SLACK || box.right > page.clientWidth - SLACK) {
      faults.push(`runs off the screen: ${quote(element)}`);
    }
  }
  for (const [index, one] of words.entries()) {
    for (const other of words.slice(index + 1)) {
      if (one.element.contains(other.element) || other.element.contains(one.element)) continue;
      const wide =
        Math.min(one.box.right, other.box.right) - Math.max(one.box.left, other.box.left);
      const high =
        Math.min(one.box.bottom, other.box.bottom) - Math.max(one.box.top, other.box.top);
      const least = Math.min(one.box.height, other.box.height);
      if (wide > SLACK && high > least * 0.35) {
        faults.push(`on top of each other: ${quote(one.element)} and ${quote(other.element)}`);
      }
    }
  }
  return [...new Set(faults)];
}

/** Runs in the page too. What every line of words is printed in, and on. */
function inksInPage() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  const paint = canvas.getContext("2d", { willReadFrequently: true });
  // Painted and read back, because styles hold colours in several notations.
  const read = (colour: string) => {
    paint?.clearRect(0, 0, 1, 1);
    if (paint) paint.fillStyle = colour;
    paint?.fillRect(0, 0, 1, 1);
    const [red = 0, green = 0, blue = 0, solid = 0] = paint?.getImageData(0, 0, 1, 1).data ?? [];
    const pairs = [red, green, blue].map((value) => value.toString(16).padStart(2, "0"));
    return { hex: `#${pairs.join("")}`, isSolid: solid === 255 };
  };
  const behind = (element: Element | null): string => {
    if (!element) return "#ffffff";
    const { hex, isSolid } = read(getComputedStyle(element).backgroundColor);
    return isSolid ? hex : behind(element.parentElement);
  };
  return [...document.querySelectorAll("body *")]
    .filter((element) => !element.closest("svg, script, style, noscript, [aria-hidden=true]"))
    .filter((element) =>
      [...element.childNodes].some(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      ),
    )
    .map((element) => {
      const { color, fontSize, fontWeight } = getComputedStyle(element);
      const size = Number.parseFloat(fontSize);
      return {
        words: (element.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 44),
        ink: read(color).hex,
        paper: behind(element),
        isLarge: size >= 24 || (size >= 18.66 && Number(fontWeight) >= 700),
      };
    });
}

/** The least contrast that the accessibility guidelines (WCAG, level AA) ask of words. */
const LEAST_CONTRAST = { large: 3, small: 4.5 } as const;

/** What a visitor would stumble over on a page. */
export async function measure(page: Page): Promise<string[]> {
  const faint = (await page.evaluate(inksInPage))
    .filter(
      ({ ink, paper, isLarge }) =>
        contrast(ink, paper) < LEAST_CONTRAST[isLarge ? "large" : "small"],
    )
    .map(({ words, ink, paper }) => `hard to read, ${ink} on ${paper}: "${words}"`);
  return [...new Set(faint), ...(await page.evaluate(faultsInPage))];
}

const ROW_PX = 10;
const COLUMNS = 120;
/** Of a screen's height. */
const LONGEST_BLANK = 0.55;
/** Difference in brightness that an eye would notice across a row. */
const VISIBLE = 9;

async function blankRows(shot: Buffer): Promise<boolean[]> {
  const { height } = await sharp(shot).metadata();
  const rows = Math.max(1, Math.round(height / ROW_PX));
  const pixels = await sharp(shot)
    .greyscale()
    .resize(COLUMNS, rows, { fit: "fill" })
    .raw()
    .toBuffer();
  return Array.from({ length: rows }, (_, row) => {
    const line = pixels.subarray(row * COLUMNS, (row + 1) * COLUMNS);
    return Math.max(...line) - Math.min(...line) < VISIBLE;
  });
}

/** Stretches of a page where there is nothing to see. */
export async function blanksIn(screens: Screens): Promise<string[]> {
  const blank = (await Promise.all(screens.shots.map(blankRows))).flat();
  const limit = (screens.height * LONGEST_BLANK) / ROW_PX;
  const found: string[] = [];
  let run = 0;
  for (const [row, isBlank] of [...blank, false].entries()) {
    if (isBlank) run += 1;
    else {
      if (run > limit) {
        const at = (((row - run) * ROW_PX) / screens.height).toFixed(1);
        found.push(`nothing to see for ${run * ROW_PX} px, from screen ${at}`);
      }
      run = 0;
    }
  }
  return found;
}
