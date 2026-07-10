import { describe, expect, it } from "vitest";
import { createInitialState } from "./mockData";
import { createBlindBoxStore } from "./store";

describe("blind box store actions", () => {
  it("creates a sealed order without revealing concrete styles", () => {
    const store = createBlindBoxStore(createInitialState());

    const order = store.buySealed("cyber-street", 2);

    expect(order.mode).toBe("sealed");
    expect(order.items).toHaveLength(2);
    expect(order.items[0].styleId).toBeNull();
    expect(order.items[0].rarity).toBeNull();
  });

  it("opens online boxes into the series collection cabinet and increments counters", () => {
    const store = createBlindBoxStore(createInitialState());

    const results = store.openOnline("cyber-street", 2);
    const state = store.getState();

    expect(results).toHaveLength(2);
    expect(state.collections.filter((item) => item.seriesId === "cyber-street").length).toBeGreaterThanOrEqual(4);
    expect(state.openingCounters["cyber-street"].basic).toBeGreaterThanOrEqual(6);
  });

  it("moves only stored collection items to the shipping list", () => {
    const store = createBlindBoxStore(createInitialState());

    store.addToShipping("col-basic-1");

    expect(store.getState().collections.find((item) => item.id === "col-basic-1")?.status).toBe("shipping");
  });

  it("exchanges an eligible stored item and consumes the original material", () => {
    const store = createBlindBoxStore(createInitialState());
    const beforeCount = store.getState().collections.length;

    const result = store.exchange("col-basic-1", ["cyber-street-rabbit"]);

    expect(result.createdCollectionIds).toHaveLength(1);
    expect(store.getState().collections).toHaveLength(beforeCount + 1);
    expect(store.getState().collections.find((item) => item.id === "col-basic-1")?.status).toBe("exchanged");
  });

  it("blocks reward claims until a series is complete", () => {
    const store = createBlindBoxStore(createInitialState());

    expect(() => store.claimReward("cyber-street")).toThrow("Reward is not claimable");
  });

  it("opens five boxes and adds five collection records", () => {
    const store = createBlindBoxStore(createInitialState());
    const beforeCount = store.getState().collections.length;

    store.openOnline("cyber-street", 5);

    expect(store.getState().collections.length).toBe(beforeCount + 5);
  });

  it("allows an advanced material to downgrade into two basic wish items", () => {
    const store = createBlindBoxStore(createInitialState());
    const beforeCount = store.getState().collections.length;

    const result = store.exchange("col-advanced-1", ["cyber-graffiti-bear", "cyber-street-rabbit"]);

    expect(result.createdCollectionIds).toHaveLength(2);
    expect(store.getState().collections.length).toBe(beforeCount + 2);
    expect(store.getState().collections.find((item) => item.id === "col-advanced-1")?.status).toBe("exchanged");
  });

  it("rejects secret materials from normal exchange", () => {
    const state = createInitialState();
    state.collections.push({
      id: "col-secret-1",
      seriesId: "cyber-street",
      styleId: "cyber-black-gold",
      rarity: "secret",
      status: "stored",
      source: "online",
      createdAt: "2026-07-10T11:00:00.000Z",
    });
    const store = createBlindBoxStore(state);

    expect(() => store.exchange("col-secret-1", ["cyber-graffiti-bear"])).toThrow("Exchange option is not available");
  });

  it("submits shipping and marks selected opened items as shipped", () => {
    const store = createBlindBoxStore(createInitialState());

    store.addToShipping("col-basic-1");
    const order = store.submitShipping();

    expect(order.mode).toBe("shipping");
    expect(store.getState().collections.find((item) => item.id === "col-basic-1")?.status).toBe("shipped");
  });
});
