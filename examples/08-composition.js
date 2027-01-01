/**
 * temporal-kit - Functional Composition Examples
 *
 * Demonstrates the pipe() utility for chaining operations.
 */

import {
  add,
  endOf,
  isBefore,
  pipe,
  startOf,
  subtract,
  Temporal,
  toZonedDateTime,
} from "../dist/polyfilled.js";

console.log("=== Functional Composition with pipe() ===\n");

// Simple pipe example
const date = Temporal.PlainDateTime.from("2025-11-30T15:45:00");
console.log(`Starting date: ${date}`);
console.log();

// Pipe: left-to-right execution
const result1 = pipe(
  date,
  (d) => startOf(d, "day"),
  (d) => add(d, { hours: 12 }),
);
console.log("pipe(date, startOf('day'), add({hours: 12})):");
console.log(`  Result: ${result1}`);
console.log();

// More complex pipe chain
const result2 = pipe(
  date,
  (d) => startOf(d, "month"),
  (d) => add(d, { weeks: 2 }),
  (d) => endOf(d, "day"),
);
console.log("pipe(date, startOf('month'), add({weeks: 2}), endOf('day')):");
console.log(`  Result: ${result2}`);
console.log();

// Pipe with multiple operations
const today = Temporal.PlainDate.from("2025-11-30");
const nextWeekEnd = pipe(
  today,
  (d) => add(d, { weeks: 1 }),
  (d) => endOf(d, "week"),
);
console.log("Next week's end (Sunday):");
console.log(`  From: ${today}`);
console.log(`  To:   ${nextWeekEnd}`);
console.log();

console.log("=== Reusable Helpers with pipe() ===\n");

// Wrap pipe() in a regular function to create reusable transformations
const noonOnStartOfDay = (d) =>
  pipe(
    d,
    (x) => startOf(x, "day"),
    (x) => add(x, { hours: 12 }),
  );

console.log("Helper: add 12 hours to start of day");
const helperResult1 = noonOnStartOfDay(date);
console.log(`  Input:  ${date}`);
console.log(`  Output: ${helperResult1}`);
console.log();

// More complex reusable function
const endOfNextMonth = (d) =>
  pipe(
    d,
    (x) => startOf(x, "month"),
    (x) => add(x, { months: 1 }),
    (x) => endOf(x, "month"),
  );

console.log("Helper: end of next month");
const helperResult2 = endOfNextMonth(date);
console.log(`  Input:  ${date}`);
console.log(`  Output: ${helperResult2}`);
console.log();

console.log("=== Practical Examples ===\n");

// Business hours calculation
console.log("--- Business Hours Calculation ---");
const businessDayStart = (d) =>
  pipe(
    d,
    (x) => startOf(x, "day"),
    (x) => add(x, { hours: 9 }), // 9 AM
  );

const businessDayEnd = (d) =>
  pipe(
    d,
    (x) => startOf(x, "day"),
    (x) => add(x, { hours: 17 }), // 5 PM
  );

const someDate = Temporal.PlainDateTime.from("2025-12-15T14:30:00");
console.log(`Date: ${someDate}`);
console.log(`Business day starts: ${businessDayStart(someDate)}`);
console.log(`Business day ends:   ${businessDayEnd(someDate)}`);
console.log();

// Deadline calculator
console.log("--- Deadline Calculator (2 weeks from month start) ---");
const calculateDeadline = pipe(
  Temporal.PlainDate.from("2025-12-15"),
  (d) => startOf(d, "month"),
  (d) => add(d, { weeks: 2 }),
  (d) => subtract(d, { days: 1 }), // One day before
);
console.log(`Deadline: ${calculateDeadline}`);
console.log();

// Event scheduling with timezone
console.log("--- Event Scheduling with Timezone ---");
const scheduleEvent = (eventDate) =>
  pipe(
    eventDate,
    (d) => startOf(d, "day"),
    (d) => add(d, { hours: 14 }), // 2 PM
    (d) => toZonedDateTime(d, "Europe/Berlin"),
  );

const eventDay = Temporal.PlainDateTime.from("2025-12-25T00:00:00");
const scheduledEvent = scheduleEvent(eventDay);
console.log(`Event scheduled: ${scheduledEvent}`);
console.log();

// Data processing pipeline
console.log("--- Data Processing Pipeline ---");
const dates = [
  Temporal.PlainDate.from("2025-11-15"),
  Temporal.PlainDate.from("2025-12-01"),
  Temporal.PlainDate.from("2025-10-30"),
];

const processDate = (d) =>
  pipe(
    d,
    (date) => startOf(date, "month"),
    (date) => endOf(date, "month"),
  );

console.log("Process dates to get end of their months:");
dates.forEach((d) => {
  const processed = processDate(d);
  console.log(`  ${d} → ${processed}`);
});
console.log();

// Conditional pipeline
console.log("--- Conditional Date Pipeline ---");
const now = Temporal.Now.plainDateTimeISO();
const targetDate = Temporal.PlainDateTime.from("2025-12-25T10:00:00");

const adjustedDate = pipe(
  targetDate,
  (d) => (isBefore(d, now) ? add(d, { years: 1 }) : d),
  (d) => startOf(d, "day"),
  (d) => add(d, { hours: 10 }),
);

console.log(`Now:           ${now}`);
console.log(`Target:        ${targetDate}`);
console.log(`Adjusted:      ${adjustedDate}`);
console.log();

// Reusable transformation
console.log("--- Reusable Date Transformations ---");
const toQuarterEnd = (d) =>
  pipe(
    d,
    (x) => {
      const month = x.month;
      const quarterEndMonth = Math.ceil(month / 3) * 3;
      return x.with({ month: quarterEndMonth });
    },
    (x) => endOf(x, "month"),
  );

const q4Date = Temporal.PlainDate.from("2025-11-15");
console.log(`Input (Q4):  ${q4Date}`);
console.log(`Quarter end: ${toQuarterEnd(q4Date)}`);
console.log();

console.log("\n✅ All composition utilities working!");
