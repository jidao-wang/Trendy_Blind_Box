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
    const initialState = createInitialState();
    const initialCollectionCount = initialState.collections.length;
    const initialBasicCount = initialState.openingCounters["cyber-street"].basic ?? 0;
    const store = createBlindBoxStore(initialState, () => 0.01);

    const results = store.openOnline("cyber-street", 2);
    const state = store.getState();

    expect(results).toHaveLength(2);
    expect(results.every((result) => result.rarity === "basic")).toBe(true);
    expect(state.collections).toHaveLength(initialCollectionCount + 2);
    expect(state.openingCounters["cyber-street"].basic).toBe(initialBasicCount + 2);
  });

  it("creates a shipping order directly from a stored collection item", () => {
    const store = createBlindBoxStore(createInitialState());

    const order = store.addToShipping("col-basic-1");

    expect(order.mode).toBe("shipping");
    expect(order.status).toBe("待发货");
    expect(order.items).toHaveLength(1);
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

  it("can open duplicate online styles when the pool has multiple units of the same style", () => {
    const state = createInitialState();
    state.inventory = state.inventory
      .filter((item) => !(item.seriesId === "cyber-street" && item.channel === "online"))
      .concat([
        {
          id: "inv-repeat-a",
          seriesId: "cyber-street",
          styleId: "cyber-graffiti-bear",
          rarity: "basic",
          channel: "online",
          status: "available",
        },
        {
          id: "inv-repeat-b",
          seriesId: "cyber-street",
          styleId: "cyber-graffiti-bear",
          rarity: "basic",
          channel: "online",
          status: "available",
        },
      ]);
    const store = createBlindBoxStore(state, () => 0.01);

    const results = store.openOnline("cyber-street", 2);

    expect(results.map((item) => item.styleId)).toEqual(["cyber-graffiti-bear", "cyber-graffiti-bear"]);
  });

  it("does not force a secret online result when the current pool has no secret inventory", () => {
    const state = createInitialState();
    state.inventory = state.inventory.filter(
      (item) => !(item.seriesId === "cyber-street" && item.channel === "online" && item.rarity === "secret"),
    );
    const store = createBlindBoxStore(state, () => 0.995);

    const [result] = store.openOnline("cyber-street", 1);

    expect(result.rarity).not.toBe("secret");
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

  it("keeps generated shipping orders in the order center state", () => {
    const store = createBlindBoxStore(createInitialState());

    const order = store.addToShipping("col-basic-1");

    const orders = store.getState().orders;
    expect(orders[orders.length - 1]).toEqual(order);
  });
});
