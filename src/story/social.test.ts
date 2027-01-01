import { describe, expect, it } from "vitest";
import { networkOf } from "./social.ts";

describe("networkOf", () => {
  it.each([
    ["https://www.facebook.com/elkpharmacy", "Facebook"],
    ["https://facebook.com/elkpharmacy", "Facebook"],
    ["https://www.instagram.com/elkpharmacy/", "Instagram"],
  ])("names the network of %s", (url, name) => {
    expect(networkOf(url)).toBe(name);
  });

  it.each([
    "",
    "elkpharmacy",
    "http://www.facebook.com/elkpharmacy",
    "https://notfacebook.com/elkpharmacy",
    "https://example.com/?next=instagram.com",
    "javascript:alert(1)//facebook.com",
  ])("leaves out %j", (url) => {
    expect(networkOf(url)).toBeNull();
  });
});
