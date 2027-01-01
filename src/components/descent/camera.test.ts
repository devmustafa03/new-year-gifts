import { describe, expect, it } from "vitest";
import { layersAt } from "./camera.ts";

describe("layersAt", () => {
  it("starts on the widest photo alone, filling the screen", () => {
    const [widest, ...rest] = layersAt(0, 4);
    expect(widest).toEqual({ scale: 1, opacity: 1 });
    expect(rest.every((layer) => layer.opacity === 0)).toBe(true);
  });

  it("ends on the closest photo alone, overfilling the screen so its soft edge is out of view", () => {
    const layers = layersAt(1, 4);
    expect(layers.slice(0, 3).every((layer) => layer.opacity === 0)).toBe(true);
    expect(layers[3]?.opacity).toBe(1);
    expect(layers[3]?.scale).toBeGreaterThan(1.3);
  });

  it("keeps every photo on the same ground: each is a quarter the size of the one before", () => {
    const [first, second, third] = layersAt(0.4, 4);
    expect((first?.scale ?? 0) / (second?.scale ?? 1)).toBeCloseTo(4);
    expect((second?.scale ?? 0) / (third?.scale ?? 1)).toBeCloseTo(4);
  });

  it("never leaves a gap: some photo that is fully opaque always covers the screen", () => {
    for (let step = 0; step <= 200; step++) {
      const covering = layersAt(step / 200, 4).some(
        (layer, index) => layer.opacity === 1 && layer.scale >= (index === 0 ? 1 : 1.3),
      );
      expect(covering, `at ${step / 200}`).toBe(true);
    }
  });

  it("stays put outside the scroll range", () => {
    expect(layersAt(-3, 4)).toEqual(layersAt(0, 4));
    expect(layersAt(9, 4)).toEqual(layersAt(1, 4));
  });
});
