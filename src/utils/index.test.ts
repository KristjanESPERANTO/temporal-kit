import { Temporal } from "temporal-polyfill";
import { describe, expect, it } from "vitest";
import { isBefore } from "../compare/index.js";
import { toPlainDate } from "../convert/index.js";
import { add } from "../math/index.js";
import { pipe } from "./index.js";

describe("Utils Functions", () => {
  describe("pipe", () => {
    it("should execute functions left to right", () => {
      const addDays = (d: Temporal.PlainDate) => add(d, { days: 5 });
      const addWeeks = (d: Temporal.PlainDate) => add(d, { weeks: 1 });

      const result = pipe(Temporal.PlainDate.from("2025-11-30"), addDays, addWeeks);

      // 2025-11-30 + 5 days = 2025-12-05 + 1 week = 2025-12-12
      expect(result.toString()).toBe("2025-12-12");
    });

    it("should work with single function", () => {
      const addDays = (d: Temporal.PlainDate) => add(d, { days: 3 });

      const result = pipe(Temporal.PlainDate.from("2025-11-30"), addDays);

      expect(result.toString()).toBe("2025-12-03");
    });

    it("should work with multiple operations", () => {
      const toDate = (d: Temporal.ZonedDateTime) => toPlainDate(d);
      const addMonth = (d: Temporal.PlainDate) => add(d, { months: 1 });

      const result = pipe(
        Temporal.ZonedDateTime.from("2025-11-30T15:30:00+01:00[Europe/Berlin]"),
        toDate,
        addMonth,
      );

      expect(result.toString()).toBe("2025-12-30");
    });

    it("should handle type transformations", () => {
      const dt = Temporal.PlainDateTime.from("2025-11-30T00:00:00");
      const toDate = (d: Temporal.PlainDateTime) => toPlainDate(d);
      const addDays = (d: Temporal.PlainDate) => add(d, { days: 5 });

      const result = pipe(dt, toDate, addDays);

      expect(result.toString()).toBe("2025-12-05");
    });

    it("should preserve inferred types", () => {
      const result: number = pipe(
        42,
        (value) => value.toString(),
        (value) => value.length,
      );

      expect(result).toBe(2);
      pipe(
        42,
        // @ts-expect-error The next function receives a string, not a number.
        (value) => value.toString(),
        (value: number) => value + 1,
      );
    });

    it("should return the input unchanged with no functions", () => {
      const date = Temporal.PlainDate.from("2025-11-30");
      expect(pipe(date)).toBe(date);
    });

    it("should infer types across ten functions", () => {
      const result: string = pipe(
        1,
        (value) => value + 1,
        (value) => value.toString(),
        (value) => value.length,
        (value) => value * 2,
        (value) => [value],
        (value) => value.join(","),
        (value) => `${value}!`,
        (value) => value.length,
        (value) => value + 10,
        (value) => value.toString(),
      );

      expect(result).toBe("12");
    });

    it("should reject more than ten functions at the type level", () => {
      const inc = (value: number) => value + 1;

      // @ts-expect-error Longer chains must be nested.
      expect(pipe(1, inc, inc, inc, inc, inc, inc, inc, inc, inc, inc, inc)).toBe(12);
      expect(pipe(pipe(1, inc, inc, inc, inc, inc, inc, inc, inc, inc, inc), inc)).toBe(12);
    });

    it("should work in comparison chains", () => {
      const date1 = Temporal.PlainDate.from("2025-11-30");
      const date2 = Temporal.PlainDate.from("2025-12-05");
      const addDays = (d: Temporal.PlainDate) => add(d, { days: 3 });

      const modifiedDate = pipe(date1, addDays);
      const isEarlier = isBefore(modifiedDate, date2);

      expect(modifiedDate.toString()).toBe("2025-12-03");
      expect(isEarlier).toBe(true);
    });
  });
});
