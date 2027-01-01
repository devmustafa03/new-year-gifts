import { describe, expect, it } from "vitest";
import { dedupeShops, rankShops, toCsv, toShop, type Shop, type OsmElement } from "./shop.ts";

const NOW = new Date("2027-01-01T00:00:00Z");

const listing = (tags: Record<string, string>): OsmElement => ({
  type: "node",
  id: 1,
  timestamp: "2026-03-01T10:00:00Z",
  lat: 18.52,
  lon: 73.85,
  tags: { name: "Example Medical Store", email: "example.medical@gmail.com", ...tags },
});

const shop = (overrides: Partial<Shop> = {}): Shop => {
  const base = toShop(listing({ amenity: "pharmacy" }), "IN");
  if (!base) throw new Error("The fixture listing was rejected");
  return { ...base, ...overrides };
};

const ids = (shops: readonly Shop[]) => shops.map(({ id }) => id);

describe("toShop", () => {
  it("keeps a pharmacy with a free-provider email and no website", () => {
    const result = toShop(
      listing({ amenity: "pharmacy", phone: "+91 98765 43210", "addr:city": "Pune" }),
      "IN",
    );
    expect(result).toMatchObject({
      id: "node/1",
      name: "Example Medical Store",
      country: "IN",
      kind: "amenity=pharmacy",
      sector: "pharma",
      email: "example.medical@gmail.com",
      phone: "+91 98765 43210",
      city: "Pune",
      lat: 18.52,
      lon: 73.85,
      lastEdited: "2026-03-01",
    });
  });

  it("reads contact: tags and takes the first of several addresses", () => {
    const result = toShop(
      listing({
        shop: "bakery",
        email: "",
        "contact:email": "Mailto:First@Gmail.com; second@gmail.com",
      }),
      "US",
    );
    expect(result?.email).toBe("first@gmail.com");
  });

  it.each(["phone", "contact:phone", "mobile", "contact:mobile"])(
    "takes the number from the tag %s",
    (key) => {
      const result = toShop(listing({ shop: "bakery", [key]: "+91 98765 43210" }), "IN");
      expect(result?.phone).toBe("+91 98765 43210");
    },
  );

  it.each(["website", "contact:website", "website:en", "url", "contact:url"])(
    "rejects a business that lists a %s",
    (key) => {
      expect(toShop(listing({ shop: "bakery", [key]: "https://example.com" }), "US")).toBeNull();
    },
  );

  it("does not mistake a mapper's source link for a website", () => {
    const result = toShop(listing({ shop: "bakery", "source:url": "https://example.com" }), "US");
    expect(result).not.toBeNull();
  });

  it("rejects an email on the business's own domain", () => {
    expect(toShop(listing({ shop: "bakery", email: "hello@example.com" }), "US")).toBeNull();
  });

  it.each([
    ["amenity", "blood_bank"],
    ["amenity", "place_of_worship"],
    ["amenity", "school"],
    ["office", "government"],
    ["shop", "vacant"],
  ])("rejects %s=%s, which is not a business to pitch", (key, value) => {
    expect(toShop(listing({ [key]: value }), "IN")).toBeNull();
  });

  it.each([
    ["brand", "Example Chain"],
    ["opening_hours", "closed"],
    ["opening_hours", "off"],
    ["disused", "yes"],
    ["abandoned", "yes"],
  ])("rejects a chain or closed business marked %s=%s", (key, value) => {
    expect(toShop(listing({ shop: "bakery", [key]: value }), "US")).toBeNull();
  });
});

describe("dedupeShops", () => {
  it("keeps the most complete listing for each email address", () => {
    const bare = shop({ id: "node/1" });
    const complete = shop({
      id: "node/2",
      phone: "+91 98765 43210",
      openingHours: "Mo-Sa 09:00-21:00",
    });
    expect(ids(dedupeShops([bare, complete], NOW))).toEqual(["node/2"]);
  });

  it("drops an address shared by more than three businesses", () => {
    const shared = [1, 2, 3, 4].map((n) => shop({ id: `node/${n}`, name: `Example Shop ${n}` }));
    expect(dedupeShops(shared, NOW)).toEqual([]);
  });
});

describe("rankShops", () => {
  it("puts pharma first, then fuller and more recently checked listings", () => {
    const staleBakery = shop({ id: "node/1", sector: "food", lastEdited: "2015-01-01" });
    const freshBakery = shop({ id: "node/2", sector: "food", phone: "+1 555 010 2000" });
    const stalePharmacy = shop({ id: "node/3", sector: "pharma", lastEdited: "2015-01-01" });
    expect(ids(rankShops([staleBakery, freshBakery, stalePharmacy], NOW))).toEqual([
      "node/3",
      "node/2",
      "node/1",
    ]);
  });
});

describe("toCsv", () => {
  it("quotes special characters and defuses spreadsheet formulas", () => {
    const csv = toCsv([shop({ name: '=HYPERLINK("x"), Inc', phone: "+91 98765 43210" })]);
    expect(csv).toContain(`"'=HYPERLINK(""x""), Inc"`);
    expect(csv).toContain("+91 98765 43210");
  });
});

describe("sectors", () => {
  it("recognises a pharma company filed under another trade", () => {
    const result = toShop(
      listing({ name: "Example Pharma Distributors", shop: "wholesale" }),
      "IN",
    );
    expect(result?.sector).toBe("pharma");
  });

  it.each(["alcohol", "cannabis", "e-cigarette", "erotic", "lottery", "tobacco", "weapons"])(
    "rejects shop=%s, a trade that gets mail accounts and hosts flagged",
    (shop) => {
      expect(toShop(listing({ shop }), "US")).toBeNull();
    },
  );
});
