import { describe, expect, it } from "vitest";
import { apart, contrast, mix } from "./colour";
import { themeVariables } from "./theme-style";
import { themes, type ThemeId } from "./themes";

const TEXT = 4.5;
/** A lit roof is a shape, not text, so it only has to stand out. */
const SHAPE = 1.5;
/** An arrow says something, so it needs what the accessibility guidelines ask of an icon. */
const ICON = 3;
const PAIRS = [
  ["onground", "ground", TEXT],
  ["onground-muted", "ground", TEXT],
  ["ink", "paper", 7],
  ["ink", "paper-deep", 7],
  ["ink-muted", "paper-deep", TEXT],
  ["onfield", "field", TEXT],
  ["onfield-muted", "field", TEXT],
  ["onlamp", "lamp", TEXT],
  ["onlamp", "lamp-strong", TEXT],
  ["lamp", "ground", SHAPE],
  ["pointer", "paper", ICON],
] as const;

/** Hue in degrees, saturation and lightness from 0 to 1. */
function hueOf(hex: string): readonly [number, number, number] {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map(
    (start) => Number.parseInt(hex.slice(start, start + 2), 16) / 255,
  );
  const [low, high] = [Math.min(red, green, blue), Math.max(red, green, blue)];
  const [light, spread] = [(low + high) / 2, high - low];
  if (spread === 0) return [0, 0, light];
  const sixth =
    high === red
      ? ((green - blue) / spread + 6) % 6
      : high === green
        ? (blue - red) / spread + 2
        : (red - green) / spread + 4;
  return [sixth * 60, spread / (1 - Math.abs(2 * light - 1)), light];
}

describe.each(Object.keys(themes) as ThemeId[])("theme %s", (id) => {
  it("has a paper of its own, not the yellow cream that generated pages wear", () => {
    const [hue, saturation, light] = hueOf(themes[id].paper);
    expect(hue >= 22 && hue <= 62 && saturation >= 0.16 && light >= 0.88).toBe(false);
  });

  it("has soft shadows in the aerial photos when its words are dark", () => {
    const { print, onground } = themes[id];
    const areWordsDark = contrast(onground, "#000000") < contrast(onground, "#ffffff");
    expect(print === "pale").toBe(areWordsDark);
  });

  const colours = themeVariables(id);
  it("has a button that can be seen on its light sections", () => {
    expect(apart(colours["--button-on-paper"] ?? "", themes[id].paper)).toBeGreaterThan(40);
    expect(
      contrast(colours["--onbutton-on-paper"] ?? "", colours["--button-on-paper"] ?? ""),
    ).toBeGreaterThanOrEqual(TEXT);
    expect(
      contrast(colours["--onbutton-on-paper"] ?? "", colours["--button-on-paper-strong"] ?? ""),
    ).toBeGreaterThanOrEqual(TEXT);
  });

  it.each(PAIRS)("%s on %s can be read", (front, back, least) => {
    const [one = "none", other = "none"] = [
      colours[`--color-${front}`],
      colours[`--color-${back}`],
    ];
    expect([one, other]).toEqual([one, other].filter((colour) => /^#[\da-f]{6}$/i.test(colour)));
    expect(contrast(one, other)).toBeGreaterThanOrEqual(least);
  });
});

describe("apart", () => {
  it("is the widest gap in one channel", () => {
    expect(apart("#ffffff", "#f3f3f2")).toBe(13);
    expect(apart("#fbe43c", "#eef1f6")).toBe(186);
  });
});

describe("mix", () => {
  it("goes from one colour to the other", () => {
    expect(mix("#000000", "#ffffff", 0)).toBe("#000000");
    expect(mix("#000000", "#ffffff", 0.5)).toBe("#808080");
    expect(mix("#102030", "#302010", 1)).toBe("#302010");
  });
});
