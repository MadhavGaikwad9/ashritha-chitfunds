import { describe, expect, it } from "vitest";
import {
  calculateAlternativeDiscount,
  calculateGross,
  calculateNet,
  examples,
  formatRupees
} from "../lib/examples";

describe("illustrative example calculations", () => {
  it("uses the approved fictional example figures", () => {
    expect(examples.map(({ tickets, months, monthlyContribution, illustrativeDiscount }) => ({
      tickets,
      months,
      monthlyContribution,
      illustrativeDiscount
    }))).toEqual([
      { tickets: 20, months: 20, monthlyContribution: 5000, illustrativeDiscount: 12000 },
      { tickets: 25, months: 25, monthlyContribution: 4000, illustrativeDiscount: 10000 },
      { tickets: 20, months: 20, monthlyContribution: 10000, illustrativeDiscount: 24000 }
    ]);
  });

  it.each([
    [20, 5000, 100000, 12000, 88000],
    [25, 4000, 100000, 10000, 90000],
    [20, 10000, 200000, 24000, 176000]
  ])("calculates gross and net for %i tickets", (tickets, contribution, expectedGross, discount, expectedNet) => {
    const gross = calculateGross(tickets, contribution);
    expect(gross).toBe(expectedGross);
    expect(calculateNet(gross, discount)).toBe(expectedNet);
  });

  it("calculates an alternative discount as half of the original", () => {
    expect(calculateAlternativeDiscount(12000)).toBe(6000);
    expect(calculateNet(100000, calculateAlternativeDiscount(12000))).toBe(94000);
  });

  it("formats rupee amounts with Indian digit grouping", () => {
    expect(formatRupees(100000)).toContain("1,00,000");
    expect(formatRupees(176000)).toContain("1,76,000");
  });
});
