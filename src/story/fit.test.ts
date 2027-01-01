import { describe, expect, it } from "vitest";
import { emWidth, inkOf, nameShape } from "./fit";

describe("emWidth", () => {
  it("agrees with names measured in Chrome, kerning and tracking included", () => {
    expect(emWidth("Lingerfelt", "newsreader")).toBeCloseTo(3.66, 1);
    expect(emWidth("AVAWATTO Yo.", "schibsted")).toBeLessThan(
      emWidth("AVAWATTO", "schibsted") + emWidth(" Yo.", "schibsted"),
    );
  });

  it("measures capitals when the face is set in capitals", () => {
    expect(emWidth("Dart", "anton")).toBe(emWidth("DART", "anton"));
  });

  it("gives an unmeasured letter room", () => {
    expect(emWidth("ß", "work")).toBeGreaterThan(0.5);
  });
});

describe("inkOf", () => {
  it("leaves out the gaps that the first and last letters keep at the margins", () => {
    const { width, lead } = inkOf("Rosa", "work");
    expect(lead).toBeCloseTo(0.1, 1);
    expect(width).toBeLessThan(emWidth("Rosa", "work") - lead);
  });

  it("says how far the last letter's box goes on past its ink", () => {
    const { width, lead, tail } = inkOf("EMI", "work");
    expect(tail).toBeGreaterThan(0);
    expect(width + lead + tail).toBeCloseTo(emWidth("EMI", "work"), 6);
  });

  it("reaches out for a letter that hangs over its edge", () => {
    expect(inkOf("J", "rokkitt").lead).toBeLessThan(0);
  });
});

describe("nameShape", () => {
  it("joins a short name on a wide screen and keeps a long one on two lines", () => {
    expect(nameShape(["Juneau Drug", "Store"], "schibsted").oneLine).toBe(true);
    expect(nameShape(["Art Smart's Dart Mart", "& Juggling Emporium"], "anton").oneLine).toBe(
      false,
    );
  });

  it("lets the longest line decide the size", () => {
    const { style } = nameShape(["Main", "Drug Company"], "young", 0);
    expect(style).toContain(`--em-tall:${inkOf("Drug Company", "young").width.toFixed(3)}`);
    expect(style).toContain("--lines-wide:2");
  });
});
