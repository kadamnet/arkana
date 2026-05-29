import { describe, expect, it } from "vitest";
import {
  BirthDateValidationError,
  calculateProfile,
  parseBirthDate,
  reduceToSingleDigit,
  sumDigits,
} from "./numerology";

describe("sumDigits", () => {
  it("sums all digits", () => {
    expect(sumDigits(29101995)).toBe(36);
    expect(sumDigits(36)).toBe(9);
  });
});

describe("reduceToSingleDigit", () => {
  it("reduces multi-digit numbers", () => {
    expect(reduceToSingleDigit(36)).toEqual({ steps: [36, 9], final: 9 });
  });
});

describe("parseBirthDate", () => {
  it("parses valid dates", () => {
    const result = parseBirthDate("29", "10", "1995");
    expect(result.day).toBe(29);
    expect(result.month).toBe(10);
    expect(result.year).toBe(1995);
    expect(result.digits).toEqual([2, 9, 1, 0, 1, 9, 9, 5]);
  });

  it("rejects invalid dates", () => {
    expect(() => parseBirthDate("31", "02", "2000")).toThrow(BirthDateValidationError);
    expect(() => parseBirthDate("29", "10", "2030")).toThrow(BirthDateValidationError);
    expect(() => parseBirthDate("29", "10", "1899")).toThrow(BirthDateValidationError);
  });
});

describe("calculateProfile", () => {
  it("29-10-1995 → life number 9", () => {
    const profile = calculateProfile("29", "10", "1995");
    expect(profile.lifeNumber).toBe(9);
    expect(profile.influenceNumber).toBe(36);
    expect(profile.steps).toEqual([36, 9]);
    expect(profile.dayNumber).toBe(2);
    expect(profile.monthNumber).toBe(1);
    expect(profile.yearNumber).toBe(6);
  });

  it("01-01-2000 → life number 4", () => {
    const profile = calculateProfile("01", "01", "2000");
    expect(profile.lifeNumber).toBe(4);
    expect(profile.influenceNumber).toBe(4);
  });

  it("31-12-1999 → valid edge case", () => {
    const profile = calculateProfile("31", "12", "1999");
    expect(profile.lifeNumber).toBe(8);
    expect(profile.dayNumber).toBe(4);
    expect(profile.monthNumber).toBe(3);
    expect(profile.yearNumber).toBe(1);
  });
});
