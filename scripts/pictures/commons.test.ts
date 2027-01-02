import { describe, expect, it, vi } from "vitest";
import { atWidth, creditFor, fairShare, patiently, ToldToWait, toPictures } from "./commons.ts";

const page = (overrides: Record<string, string>, info: object = {}) => ({
  pageid: 7,
  title: "File:Elk Avenue, 1940.jpg",
  imageinfo: [
    {
      mime: "image/jpeg",
      width: 2000,
      height: 1500,
      url: "https://upload.example/Elk.jpg",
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

  it.each([
    ["Penis head", "Self-published work"],
    ["DSC 0412", "Human male genitalia|Self-published work"],
    ["Le miroir", "Nude women with mirrors"],
  ])("leaves out %s, filed under %s, which no shop can show", (title, Categories) => {
    const picture = { ...page({ Categories }), title: `File:${title}.jpg` };
    expect(toPictures({ query: { pages: [picture] } })).toEqual([]);
  });

  it("keeps a temple whose description mentions its erotic sculptures", () => {
    const temple = page({
      ImageDescription: "A temple with some erotic sculptures and nude figures",
    });
    expect(toPictures({ query: { pages: [temple] } })).toHaveLength(1);
  });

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

  it("says a name once that Commons gives twice", () => {
    expect(credit("Sampler, 1813", "Unknown author Unknown author")).toEqual([
      "Sampler, 1813",
      "Unknown author",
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

describe("patiently", () => {
  it("tries again after each wait, until it works", async () => {
    const attempt = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error("status 429"))
      .mockRejectedValueOnce(new Error("status 429"))
      .mockResolvedValue("picture");
    await expect(patiently(attempt, [0, 0])).resolves.toBe("picture");
    expect(attempt).toHaveBeenCalledTimes(3);
  });

  it("doesn't ask again when it was told to stay away for longer than it can wait", async () => {
    const attempt = vi.fn<() => Promise<string>>().mockRejectedValue(new ToldToWait(600));
    await expect(patiently(attempt, [0, 0])).rejects.toThrow(/10 minutes/);
    expect(attempt).toHaveBeenCalledTimes(1);
  });

  it("gives up with the last error once the waits are used up", async () => {
    const attempt = vi.fn<() => Promise<string>>().mockRejectedValue(new Error("status 429"));
    await expect(patiently(attempt, [0])).rejects.toThrow("status 429");
    expect(attempt).toHaveBeenCalledTimes(2);
  });
});

describe("atWidth", () => {
  const thumb = "https://thumb.example/commons/thumb/3/3f/Elk.jpg/500px-Elk.jpg?utm_source=x";

  it("asks for a larger copy of a wide picture", () => {
    expect(atWidth({ thumb, width: 4000 }, 1920)).toBe(
      "https://thumb.example/commons/thumb/3/3f/Elk.jpg/1920px-Elk.jpg?utm_source=x",
    );
  });

  it("takes the next standard size of a narrower one, because originals are refused", () => {
    expect(atWidth({ thumb, width: 1856 }, 1920)).toMatch(/\/1280px-Elk\.jpg/);
    expect(atWidth({ thumb, width: 1280 }, 1920)).toMatch(/\/960px-Elk\.jpg/);
  });
});

describe("fairShare", () => {
  const picture = (id: number, ...categories: string[]) => ({ id, categories });

  it("takes the first few of each category, and of whatever fits none", () => {
    const found = [
      picture(1, "Forts"),
      picture(2, "Forts", "Rivers"),
      picture(3, "Forts"),
      picture(4, "Rivers"),
      picture(5, "Elsewhere"),
    ];
    const ids = fairShare(found, ["Forts", "Rivers"], 2).map(({ id }) => id);
    expect(ids).toEqual([1, 2, 4, 5]);
  });
});
