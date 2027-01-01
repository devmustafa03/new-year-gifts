import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { evenlyExposed } from "./drawn-aerials.ts";

/** A grey ramp between two brightnesses. */
const ramp = (from: number, to: number) => {
  const pixels = Buffer.from(
    Array.from({ length: 256 * 3 }, (_, at) => from + ((to - from) * Math.floor(at / 3)) / 255),
  );
  return sharp(pixels, { raw: { width: 256, height: 1, channels: 3 } })
    .png()
    .toBuffer();
};

const statsOf = async (photo: Buffer) => {
  const channel = (await sharp(photo).stats()).channels[0];
  return { mean: channel?.mean ?? 0, spread: (channel?.max ?? 0) - (channel?.min ?? 0) };
};

describe("evenlyExposed", () => {
  it.each([
    ["nearly black", 10, 70],
    ["nearly white", 140, 240],
  ])("brings a %s photo to the usual brightness, with full contrast", async (_, from, to) => {
    const { mean, spread } = await statsOf(await evenlyExposed(await ramp(from, to)));
    expect(mean).toBeGreaterThan(95);
    expect(mean).toBeLessThan(115);
    expect(spread).toBeGreaterThan(240);
  });
});
