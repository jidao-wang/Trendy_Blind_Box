import { describe, expect, it } from "vitest";
import { createInitialState } from "./mockData";
import {
  getCompletionProgress,
  getExchangeOptions,
  getMaxOpenQuantity,
  getRarityValue,
  getStylesForSeries,
} from "./rules";

describe("blind box domain rules", () => {
  it("calculates maximum online opening quantity from allowance, inventory, and cap", () => {
    const state = createInitialState();

    expect(getMaxOpenQuantity(state, "cyber-street")).toBe(8);
  });

  it("maps rarity to exchange value points and excludes secret items", () => {
    expect(getRarityValue("basic")).toBe(1);
    expect(getRarityValue("advanced")).toBe(2);
    expect(getRarityValue("rare")).toBe(3);
    expect(getRarityValue("secret")).toBe(0);
  });

  it("returns concrete styles for a series", () => {
    const state = createInitialState();

    expect(getStylesForSeries(state, "cyber-street").length).toBeGreaterThanOrEqual(8);
  });

  it("returns exchange options for an eligible stored advanced item", () => {
    const state = createInitialState();

    const options = getExchangeOptions(state, "cyber-street", "col-advanced-1");

    expect(options[0].totalValue).toBe(2);
    expect(options.some((option) => option.targetStyleIds.length === 2)).toBe(true);
  });

  it("calculates per-series completion progress from effective collection records", () => {
    const state = createInitialState();

    const progress = getCompletionProgress(state, "cyber-street");

    expect(progress.totalStyles).toBeGreaterThan(0);
    expect(progress.ownedStyles).toBeGreaterThan(0);
    expect(progress.seriesId).toBe("cyber-street");
  });
});
