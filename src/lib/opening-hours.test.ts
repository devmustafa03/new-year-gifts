import { describe, expect, it } from "vitest";
import { describeStatus, hoursRows, parseOpeningHours, shopStatus } from "./opening-hours.ts";

describe("parseOpeningHours", () => {
  it("reads ranges of days and single days", () => {
    expect(parseOpeningHours("Mo-Fr 09:00-17:30; Sa 09:00-12:00")).toEqual([
      [],
      [["09:00", "17:30"]],
      [["09:00", "17:30"]],
      [["09:00", "17:30"]],
      [["09:00", "17:30"]],
      [["09:00", "17:30"]],
      [["09:00", "12:00"]],
    ]);
  });

  it("reads lists, lunch breaks, one-digit hours and ranges that wrap the week", () => {
    const week = parseOpeningHours("Fr-Mo,We 9:00-12:00,13:00-18:00");
    expect(week?.map((day) => day.length)).toEqual([2, 2, 0, 2, 0, 2, 2]);
    expect(week?.[1]).toEqual([
      ["09:00", "12:00"],
      ["13:00", "18:00"],
    ]);
  });

  it("lets a later rule replace an earlier one and skips public holidays", () => {
    const week = parseOpeningHours("Mo-Su 10:00-20:00; Su off; PH off");
    expect(week?.[0]).toEqual([]);
    expect(week?.[6]).toEqual([["10:00", "20:00"]]);
  });

  it("reads hours with no days as every day, and 24/7", () => {
    expect(parseOpeningHours("08:00-22:00")?.every((day) => day[0]?.[0] === "08:00")).toBe(true);
    expect(parseOpeningHours("24/7")?.every((day) => day[0]?.[1] === "24:00")).toBe(true);
  });

  it.each([
    ["mo-su 09:30-22:30", "Mo-Su 09:30-22:30"],
    ["Mo- Su 9:00 - 22:00", "Mo-Su 09:00-22:00"],
    ["Mo-Fr 08:00-17:00, Sa 08:00-12:00, Su Closed", "Mo-Fr 08:00-17:00; Sa 08:00-12:00; Su off"],
    ["Mo-Sa 10:00-17:00; Su,PH off", "Mo-Sa 10:00-17:00; Su off"],
    ["Mo-Su,PH 10:00-22:00", "Mo-Su 10:00-22:00"],
    ["Mo-Su 09:00-18:00; PH,Su off", "Mo-Su 09:00-18:00; Su off"],
  ])("reads %j, as people type it, like %j", (typed, proper) => {
    expect(parseOpeningHours(typed)).toEqual(parseOpeningHours(proper));
    expect(parseOpeningHours(typed)).not.toBeNull();
  });

  it.each([
    "",
    "sunrise-sunset",
    "Apr-Oct Mo-Fr 09:00-17:00",
    "Mo-Fr 09:00+",
    "by appointment",
    "Mo-Sa 10:00-16:00; Su",
    "Th-Sa 11:00-16:00, Th[1] 09:00-17:00",
    "Su off",
  ])("gives up on %j instead of guessing", (text) => {
    expect(parseOpeningHours(text)).toBeNull();
  });
});

describe("shopStatus", () => {
  const week = parseOpeningHours("Mo-Fr 09:00-17:30; Sa 09:00-12:00") ?? [];
  const at = (utc: string) => shopStatus(week, new Date(utc), "America/New_York");

  it("counts the minutes left while open, in the shop's own time", () => {
    // Friday 14:18 in Tennessee.
    expect(at("2027-01-01T19:18:00Z")).toEqual({ open: true, until: "17:30", minutes: 192 });
  });

  it("says when it opens later the same day", () => {
    expect(at("2027-01-01T13:00:00Z")).toEqual({
      open: false,
      opens: "09:00",
      daysAway: 0,
      day: 5,
    });
  });

  it("looks past closed days for the next opening", () => {
    // Saturday 12:00 on the dot is closed; Sunday has no hours.
    expect(at("2027-01-02T17:00:00Z")).toEqual({
      open: false,
      opens: "09:00",
      daysAway: 2,
      day: 1,
    });
  });

  it("stays open past midnight", () => {
    const late = parseOpeningHours("Fr 18:00-02:00") ?? [];
    expect(shopStatus(late, new Date("2027-01-02T06:30:00Z"), "America/New_York")).toEqual({
      open: true,
      until: "02:00",
      minutes: 30,
    });
  });

  it.each([
    ["Fr 18:00-24:00; Sa 00:00-02:00", "02:00", 7 * 60],
    ["Fr 18:00-02:00; Sa 02:00-05:00", "05:00", 10 * 60],
    ["Fr 09:00-20:00,19:30-22:00", "22:00", 3 * 60],
  ])("counts on when the next shift starts where this one ends: %s", (hours, until, minutes) => {
    const friday7pm = new Date("2027-01-02T00:00:00Z");
    expect(shopStatus(parseOpeningHours(hours) ?? [], friday7pm, "America/New_York")).toEqual({
      open: true,
      until,
      minutes,
    });
  });

  it("has nothing to say about a shop with no hours", () => {
    expect(shopStatus([[], [], [], [], [], [], []], new Date(), "America/New_York")).toBeNull();
  });
});

describe("describeStatus", () => {
  const words = {
    open: "The light is on until {until}. That leaves {left} to linger.",
    closed: "The light is off. It comes back on {when} at {opens}.",
  };
  const say = (status: Parameters<typeof describeStatus>[0]) =>
    describeStatus(status, words, "en-US");

  it.each([
    [192, "3\u00a0hours 12\u00a0minutes"],
    [60, "1\u00a0hour"],
    [61, "1\u00a0hour 1\u00a0minute"],
    [1, "1\u00a0minute"],
  ])("puts %i minutes in words", (minutes, left) => {
    expect(say({ open: true, until: "17:30", minutes })).toBe(
      `The light is on until 5:30\u00a0pm. That leaves ${left} to linger.`,
    );
  });

  it.each([
    [0, "today"],
    [1, "tomorrow"],
    [2, "on Monday"],
  ])("names the next opening %i days away", (daysAway, when) => {
    expect(say({ open: false, opens: "09:00", daysAway, day: 1 })).toBe(
      `The light is off. It comes back on ${when} at 9\u00a0am.`,
    );
  });
});

describe("hoursRows", () => {
  it("joins neighbouring days that keep the same hours, Monday first", () => {
    const week = parseOpeningHours("Mo-Fr 09:00-17:30; Sa 09:00-12:00") ?? [];
    expect(hoursRows(week, "en-US")).toEqual([
      { days: "Monday to Friday", hours: "9 am to 5:30 pm" },
      { days: "Saturday", hours: "9 am to noon" },
      { days: "Sunday", hours: "Closed" },
    ]);
  });

  it("keeps lunch breaks, and says it plainly when every day is the same", () => {
    const week = parseOpeningHours("10:00-14:00,17:00-24:00") ?? [];
    expect(hoursRows(week, "en-US")).toEqual([
      { days: "Every day", hours: "10 am to 2 pm, 5 pm to midnight" },
    ]);
  });

  it("calls a shop that never closes by its name", () => {
    expect(hoursRows(parseOpeningHours("24/7") ?? [], "en-US")).toEqual([
      { days: "Every day", hours: "Open all day and night" },
    ]);
  });
});
