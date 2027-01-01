import { describe, expect, it } from "vitest";
import { belongsTo, candidateDomains, type Page } from "./website-check.ts";

const place = {
  name: "Example Medical Store",
  phone: "+91 98765 43210",
  city: "Pune",
  state: "",
  country: "IN",
} as const;

const page = (html: string): Page => ({ html, blocked: false });

describe("candidateDomains", () => {
  it("tries the whole name with the country's usual endings", () => {
    expect(candidateDomains(place)).toEqual(
      expect.arrayContaining([
        "examplemedicalstore.com",
        "examplemedicalstore.in",
        "examplemedicalstore.co.in",
        "example-medical-store.com",
      ]),
    );
  });

  it.each([
    ["Joe's Auto Repair, LLC", "joesautorepair.com"],
    ["Example Hill Pharmacy & Compounding Center", "examplehillpharmacy.com"],
    ["Example Drug Company", "exampledrug.com"],
    ["Example Drug Store", "exampledrug.com"],
    ["Example Drug", "exampledrugco.com"],
    ["Example Pharmacy", "examplepharmacyal.com"],
    ["Example Pharmacy", "examplepharmacyoneonta.com"],
    ["Example Medical Agency (Wholesale Medicines)", "examplemedicalagency.com"],
  ])("guesses the shorter or longer address %s might use: %s", (name, domain) => {
    const shop = { name, phone: "", city: "Oneonta", state: "AL", country: "US" } as const;
    expect(candidateDomains(shop)).toContain(domain);
  });

  it("returns nothing for names that cannot be guessed as a domain", () => {
    expect(candidateDomains({ ...place, name: "दवा घर" })).toEqual([]);
    expect(candidateDomains({ ...place, name: "Ali" })).toEqual([]);
  });
});

describe("belongsTo", () => {
  it("recognises the phone number in any format", () => {
    expect(belongsTo(page("<p>Call 098765-43210</p>"), "examplemedical.com", place)).toBe(true);
  });

  it("recognises the name together with the city", () => {
    const html = "<h1>Example Medical Store</h1><p>Kothrud, Pune</p>";
    expect(belongsTo(page(html), "examplemedical.com", place)).toBe(true);
  });

  it("accepts a whole-name domain that shows the name, such as another branch's site", () => {
    const html = "<title>Example Medical Store</title>";
    expect(belongsTo(page(html), "examplemedicalstore.com", place)).toBe(true);
  });

  it("accepts a whole-name domain that refuses to answer a script", () => {
    const refused = { html: "", blocked: true };
    expect(belongsTo(refused, "examplemedicalstore.com", place)).toBe(true);
    expect(belongsTo(refused, "examplemedical.com", place)).toBe(false);
  });

  it("does not claim a shortened domain that shows neither the phone nor the city", () => {
    const html = "<title>Example Medical Store</title><p>Serving Toronto</p>";
    expect(belongsTo(page(html), "examplemedical.com", place)).toBe(false);
  });

  it("ignores a parked domain", () => {
    const html = "<h1>Example Medical Store</h1><p>This domain is for sale</p>";
    expect(belongsTo(page(html), "examplemedicalstore.com", place)).toBe(false);
  });
});
