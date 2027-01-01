import { describe, expect, it, vi } from "vitest";
import { belongsTo, candidateDomains, findWebsites, type Page } from "./website-check.ts";

vi.mock("node:dns/promises", () => ({
  Resolver: class {
    setServers() {}
    resolve4 = () => Promise.reject(new Error("queryA ECONNREFUSED"));
  },
}));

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
    ["NP", "examplemedicalstore.com.np"],
    ["LK", "examplemedicalstore.lk"],
    ["BD", "examplemedicalstore.com.bd"],
    ["BT", "examplemedicalstore.bt"],
  ] as const)("knows the endings used in %s", (country, domain) => {
    expect(candidateDomains({ ...place, country })).toContain(domain);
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

  it.each([
    ["the mail address", { email: "examplemeds@example.com" }, "examplemeds.com"],
    ["the social page", { social: "https://www.instagram.com/example.meds/" }, "examplemeds.com"],
    ["a bare handle", { social: "examplemeds" }, "examplemeds.com"],
    ["the mail address and the state", { email: "examplemeds@example.com" }, "examplemedsal.com"],
  ])("guesses an address like %s", (_, handles, domain) => {
    const shop = { ...place, name: "Meds", city: "Oneonta", state: "AL", country: "US" } as const;
    expect(candidateDomains({ ...shop, ...handles })).toContain(domain);
  });

  it("guesses the first word with the city", () => {
    const shop = { name: "D'Angelo's Subs & Salads", phone: "", city: "Venice", state: "FL" };
    expect(candidateDomains({ ...shop, country: "US" })).toContain("dangelosvenice.com");
  });

  it("finds no handle in the address of a numbered page", () => {
    const social = "https://www.facebook.com/profile.php?id=100088236736771";
    expect(candidateDomains({ ...place, name: "Ali", social })).toEqual([]);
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

describe("findWebsites", () => {
  it("doesn't take a computer that is offline for a town without websites", async () => {
    await expect(findWebsites([])).rejects.toThrow(/offline/);
  });
});
