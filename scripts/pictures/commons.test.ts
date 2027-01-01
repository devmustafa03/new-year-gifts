import { describe, expect, it } from "vitest";
import { creditFor, toPictures } from "./commons.ts";

const page = (overrides: Record<string, string>, info: object = {}) => ({
  pageid: 7,
  title: "File:Elk Avenue, 1940.jpg",
  imageinfo: [
    {
      mime: "image/jpeg",
      width: 2000,
      height: 1500,
      descriptionurl: "https://commons.wikimedia.org/wiki/File:Elk_Avenue,_1940.jpg",
      thumburl: "https://thumb.example/500px-Elk.jpg?utm_source=x",
      extmetadata: Object.fromEntries(
        Object.entries({
          LicenseShortName: "CC BY-SA 3.0",
          LicenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
          Artist: '<a href="//x">A. Person</a>',
          ...overrides,
        }).map(([key, value]) => [key, { value }]),
      ),
      ...info,
    },
  ],
});

describe("toPictures", () => {
  it("keeps what a credit line needs, as plain text", () => {
    expect(toPictures({ query: { pages: [page({})] } })).toEqual([
      expect.objectContaining({
        id: 7,
        title: "Elk Avenue, 1940",
        creator: "A. Person",
        licence: "CC BY-SA 3.0",
        licenceUrl: "https://creativecommons.org/licenses/by-sa/3.0",
        page: "https://commons.wikimedia.org/wiki/File:Elk_Avenue,_1940.jpg",
      }),
    ]);
  });

  it.each(["CC BY-NC 4.0", "CC BY-ND 2.0", "CC BY-NC-SA 2.0", "GFDL", "Fair use", ""])(
    "leaves out pictures under %s",
    (licence) => {
      expect(toPictures({ query: { pages: [page({ LicenseShortName: licence })] } })).toEqual([]);
    },
  );

  it.each(["CC0", "Public domain", "CC BY 4.0", "CC BY-SA 2.0"])("keeps %s", (licence) => {
    expect(toPictures({ query: { pages: [page({ LicenseShortName: licence })] } })).toHaveLength(1);
  });

  it("leaves out small pictures and files that are not photographs", () => {
    const small = page({}, { width: 640, height: 480 });
    const drawing = page({}, { mime: "image/svg+xml" });
    expect(toPictures({ query: { pages: [small, drawing] } })).toEqual([]);
  });

  it.each(["ISS047-E-43989 - View of Earth", "Fulvifomes robiniae 181317822"])(
    "leaves out %s, which is filed near every town but shows none of them",
    (title) => {
      const picture = { ...page({}), title: `File:${title}.jpg` };
      expect(toPictures({ query: { pages: [picture] } })).toEqual([]);
    },
  );

  it("reads an empty answer as no pictures", () => {
    expect(toPictures({})).toEqual([]);
  });
});

describe("creditFor", () => {
  const credit = (title: string, creator: string) => {
    const named = creditFor({ title, creator, licence: "", licenceUrl: "", page: "" });
    return [named.title, named.creator];
  };

  it("turns a survey's catalogue entry into words", () => {
    expect(
      credit(
        "EXTERIOR, SOUTHWEST VIEW - Elizabethton Covered Bridge, Hattie Avenue, Elizabethton, Carter County, TN HABS TENN,10-ELIZ,2-3",
        "Boucher, Jack E.",
      ),
    ).toEqual(["Elizabethton Covered Bridge, exterior, southwest view", "Jack E. Boucher"]);
    expect(
      credit(
        "East elevation. Looking W. - Doe River Bridge, TN HAER TN-41-2",
        "Lowe, Jet, creator",
      ),
    ).toEqual(["Doe River Bridge, east elevation, looking W", "Jet Lowe"]);
  });

  it("leaves names written normally alone", () => {
    expect(credit("Elk Avenue, 1940 - looking east", "Brian Stansberry")).toEqual([
      "Elk Avenue, 1940 - looking east",
      "Brian Stansberry",
    ]);
  });

  it("separates words that a file name had joined", () => {
    expect(credit("Elizabethton-post-office_tn1", "")).toEqual([
      "Elizabethton post office tn1",
      "",
    ]);
  });

  it("keeps the first of a long list of agencies", () => {
    expect(
      credit(
        "A crowd - btv1b53206124t",
        "Pacific and Atlantic (Agence photographique). Agence photographique pour le document",
      ),
    ).toEqual(["A crowd", "Pacific and Atlantic (Agence photographique)"]);
  });
});
