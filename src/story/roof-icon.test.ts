import { describe, expect, it } from "vitest";
import { boxOf, roofIcon } from "./roof-icon";

describe("boxOf", () => {
  it("follows relative steps from the first corner", () => {
    expect(boxOf("M-20 10l100 0 0 50 -100 0z")).toEqual({
      left: -20,
      top: 10,
      width: 100,
      height: 50,
    });
  });
});

describe("roofIcon", () => {
  it("draws the shop's own roof, or a plain lamp when its outline isn't mapped", () => {
    expect(decodeURIComponent(roofIcon("M0 0l10 0 0 10z", "#ffcc00", "#000000"))).toContain(
      "M0 0l10 0 0 10z",
    );
    expect(decodeURIComponent(roofIcon(null, "#ffcc00", "#000000"))).toContain("<circle");
  });
});
