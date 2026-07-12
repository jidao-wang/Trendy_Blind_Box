import { createContext, type PropsWithChildren, useContext, useEffect, useMemo, useState } from "react";
import { createInitialState } from "./mockData";
import {
  drawOnlineInventoryItems,
  drawInventoryItems,
  getCompletionProgress,
  getExchangeOptions,
  getMaxOpenQuantity,
  getRarityValue,
  getSeriesById,
  getStyleById,
} from "./rules";
import type {
  AppState,
  CollectionItem,
  ExchangeResult,
  OpenResult,
  Order,
  OrderItem,
  Rarity,
  RewardClaim,
} from "./types";

const storageKey = "trendy-blind-box-react-v2";

type Listener = (state: AppState) => void;

export interface BlindBoxStore {
  getState(): AppState;
  subscribe(listener: Listener): () => void;
  buySealed(seriesId: string, quantity: number): Order;
  openOnline(seriesId: string, quantity: number): OpenResult[];
  addToShipping(collectionId: string): Order;
  submitShipping(): Order;
  exchange(collectionId: string, targetStyleIds: string[]): ExchangeResult;
  claimReward(seriesId: string): RewardClaim;
  resetDemo(): void;
}

export interface BlindBoxContextValue extends BlindBoxStore {
  state: AppState;
}

function nowIso() {
  return new Date().toISOString();
}

function makeId(prefix: string, parts: Array<string | number>) {
  return `${prefix}-${parts.join("-")}`;
}

function cloneState(state: AppState): AppState {
  return structuredClone(state) as AppState;
}

function loadPersistedState(): AppState {
  const freshState = createInitialState();
  if (typeof localStorage === "undefined") {
    return freshState;
  }
  const stored = localStorage.getItem(storageKey);
  if (!stored) {
    return freshState;
  }
  try {
    const parsed = JSON.parse(stored) as AppState;
    const staleDemoData =
      parsed.series.length !== freshState.series.length ||
      parsed.itemStyles.length !== freshState.itemStyles.length ||
      parsed.inventory.length !== freshState.inventory.length;

    return staleDemoData ? freshState : parsed;
  } catch {
    return freshState;
  }
}

function persistState(state: AppState) {
  if (typeof localStorage !== "undefined") {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }
}

export function createBlindBoxStore(
  initialState: AppState = createInitialState(),
  random: () => number = Math.random,
): BlindBoxStore {
  let state = cloneState(initialState);
  const listeners = new Set<Listener>();

  function setState(nextState: AppState) {
    state = nextState;
    persistState(state);
    listeners.forEach((listener) => listener(state));
  }

  function updateInventory(nextState: AppState, inventoryIds: string[], status: "locked" | "sold" | "exchanged") {
    nextState.inventory = nextState.inventory.map((item) =>
      inventoryIds.includes(item.id) ? { ...item, status } : item,
    );
  }

  function incrementAllowance(nextState: AppState, seriesId: string, quantity: number) {
    const existing = nextState.userAllowances.find((item) => item.seriesId === seriesId);
    if (existing) {
      existing.used += quantity;
    } else {
      nextState.userAllowances.push({ seriesId, used: quantity });
    }
  }

  function incrementCounter(nextState: AppState, seriesId: string, rarity: Rarity) {
    nextState.openingCounters[seriesId] = nextState.openingCounters[seriesId] ?? {};
    nextState.openingCounters[seriesId][rarity] = (nextState.openingCounters[seriesId][rarity] ?? 0) + 1;
  }

  return {
    getState() {
      return state;
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    buySealed(seriesId, quantity) {
      if (quantity < 1) {
        throw new Error("Quantity must be at least 1");
      }
      const nextState = cloneState(state);
      const series = getSeriesById(nextState, seriesId);
      const inventoryItems = drawInventoryItems(nextState, seriesId, "sealed", quantity);
      if (inventoryItems.length < quantity) {
        throw new Error("Not enough sealed inventory");
      }
      updateInventory(nextState, inventoryItems.map((item) => item.id), "sold");
      const order: Order = {
        id: makeId("order-sealed", [seriesId, nextState.orders.length + 1]),
        mode: "sealed",
        title: `${series.name} 未拆封盲盒`,
        status: "待发货",
        createdAt: nowIso(),
        items: inventoryItems.map<OrderItem>((item) => ({
          id: makeId("order-item", [item.id]),
          seriesId,
          styleId: null,
          rarity: null,
          quantity: 1,
        })),
      };
      nextState.orders.push(order);
      setState(nextState);
      return order;
    },
    openOnline(seriesId, quantity) {
      const maxQuantity = getMaxOpenQuantity(state, seriesId);
      if (quantity < 1 || quantity > maxQuantity) {
        throw new Error(`Open quantity must be between 1 and ${maxQuantity}`);
      }
      const nextState = cloneState(state);
      const series = getSeriesById(nextState, seriesId);
      const inventoryItems = drawOnlineInventoryItems(nextState, seriesId, quantity, random);
      if (inventoryItems.length < quantity) {
        throw new Error("Not enough online inventory");
      }
      updateInventory(nextState, inventoryItems.map((item) => item.id), "sold");
      incrementAllowance(nextState, seriesId, quantity);

      const results = inventoryItems.map<OpenResult>((item, index) => {
        const collectionId = makeId("col", [seriesId, nextState.collections.length + index + 1]);
        const collectionItem: CollectionItem = {
          id: collectionId,
          seriesId,
          styleId: item.styleId,
          rarity: item.rarity,
          status: "stored",
          source: "online",
          createdAt: nowIso(),
        };
        nextState.collections.push(collectionItem);
        incrementCounter(nextState, seriesId, item.rarity);
        return {
          collectionId,
          seriesId,
          styleId: item.styleId,
          rarity: item.rarity,
        };
      });

      nextState.orders.push({
        id: makeId("order-online", [seriesId, nextState.orders.length + 1]),
        mode: "online",
        title: `${series.name} 线上开盒`,
        status: "已开盒",
        createdAt: nowIso(),
        items: inventoryItems.map((item) => ({
          id: makeId("order-item", [item.id]),
          seriesId,
          styleId: item.styleId,
          rarity: item.rarity,
          quantity: 1,
        })),
      });
      setState(nextState);
      return results;
    },
    addToShipping(collectionId) {
      const nextState = cloneState(state);
      const collectionItem = nextState.collections.find((item) => item.id === collectionId);
      if (!collectionItem || collectionItem.status !== "stored") {
        throw new Error("Collection item is not available for shipping");
      }
      const series = getSeriesById(nextState, collectionItem.seriesId);
      nextState.collections = nextState.collections.map((item) =>
        item.id === collectionId && item.status === "stored" ? { ...item, status: "shipping" } : item,
      );
      const order: Order = {
        id: makeId("order-shipping", [collectionId, nextState.orders.length + 1]),
        mode: "shipping",
        title: `${series.name} 已开盒商品发货`,
        status: "待发货",
        createdAt: nowIso(),
        items: [
          {
            id: makeId("shipping-item", [collectionId]),
            seriesId: collectionItem.seriesId,
            styleId: collectionItem.styleId,
            rarity: collectionItem.rarity,
            quantity: 1,
          },
        ],
      };
      nextState.orders.push(order);
      setState(nextState);
      return order;
    },
    submitShipping() {
      const nextState = cloneState(state);
      const shippingItems = nextState.collections.filter((item) => item.status === "shipping");
      if (shippingItems.length === 0) {
        throw new Error("Shipping list is empty");
      }
      nextState.collections = nextState.collections.map((item) =>
        item.status === "shipping" ? { ...item, status: "shipped" } : item,
      );
      const order: Order = {
        id: makeId("order-shipping", [nextState.orders.length + 1]),
        mode: "shipping",
        title: "合并发货",
        status: "已提交发货",
        createdAt: nowIso(),
        items: shippingItems.map((item) => ({
          id: makeId("shipping-item", [item.id]),
          seriesId: item.seriesId,
          styleId: item.styleId,
          rarity: item.rarity,
          quantity: 1,
        })),
      };
      nextState.orders.push(order);
      setState(nextState);
      return order;
    },
    exchange(collectionId, targetStyleIds) {
      const material = state.collections.find((item) => item.id === collectionId);
      if (!material) {
        throw new Error("Exchange material not found");
      }
      const options = getExchangeOptions(state, material.seriesId, collectionId);
      const requestedValue = targetStyleIds.reduce(
        (total, styleId) => total + getRarityValue(getStyleById(state, styleId).rarity),
        0,
      );
      const materialValue = getRarityValue(material.rarity);
      const exactOption = options.find(
        (option) =>
          option.targetStyleIds.length === targetStyleIds.length &&
          option.targetStyleIds.every((styleId) => targetStyleIds.includes(styleId)),
      );
      if (!exactOption || requestedValue !== materialValue) {
        throw new Error("Exchange option is not available");
      }

      const nextState = cloneState(state);
      const createdCollectionIds: string[] = [];
      nextState.collections = nextState.collections.map((item) =>
        item.id === collectionId ? { ...item, status: "exchanged" } : item,
      );
      targetStyleIds.forEach((styleId, index) => {
        const style = getStyleById(nextState, styleId);
        const collectionIdForTarget = makeId("col-exchange", [style.seriesId, nextState.collections.length + index + 1]);
        createdCollectionIds.push(collectionIdForTarget);
        nextState.collections.push({
          id: collectionIdForTarget,
          seriesId: style.seriesId,
          styleId: style.id,
          rarity: style.rarity,
          status: "stored",
          source: "exchange",
          createdAt: nowIso(),
        });
      });
      nextState.orders.push({
        id: makeId("order-exchange", [nextState.orders.length + 1]),
        mode: "exchange",
        title: "心愿池兑换",
        status: "已兑换",
        createdAt: nowIso(),
        items: targetStyleIds.map((styleId) => {
          const style = getStyleById(nextState, styleId);
          return {
            id: makeId("exchange-item", [styleId]),
            seriesId: style.seriesId,
            styleId,
            rarity: style.rarity,
            quantity: 1,
          };
        }),
      });
      setState(nextState);
      return {
        materialCollectionId: collectionId,
        createdCollectionIds,
      } satisfies ExchangeResult;
    },
    claimReward(seriesId) {
      const progress = getCompletionProgress(state, seriesId);
      if (!progress.complete) {
        throw new Error("Reward is not claimable");
      }
      const nextState = cloneState(state);
      const series = getSeriesById(nextState, seriesId);
      const reward: RewardClaim = {
        id: makeId("reward", [seriesId, nextState.rewardClaims.length + 1]),
        seriesId,
        rewardName: series.rewardName,
        status: "claimed",
        createdAt: nowIso(),
      };
      nextState.rewardClaims.push(reward);
      nextState.orders.push({
        id: makeId("order-reward", [nextState.orders.length + 1]),
        mode: "reward",
        title: series.rewardName,
        status: "待发货",
        createdAt: nowIso(),
        items: [
          {
            id: makeId("reward-item", [seriesId]),
            seriesId,
            styleId: null,
            rarity: null,
            quantity: 1,
          },
        ],
      });
      setState(nextState);
      return reward;
    },
    resetDemo() {
      setState(createInitialState());
    },
  };
}

const BlindBoxContext = createContext<BlindBoxContextValue | null>(null);

export function BlindBoxProvider({ children }: PropsWithChildren) {
  const store = useMemo(() => createBlindBoxStore(loadPersistedState()), []);
  const [state, setState] = useState(store.getState());

  useEffect(() => store.subscribe(setState), [store]);
  useEffect(() => {
    const freshState = createInitialState();
    const staleDemoData =
      state.series.length !== freshState.series.length ||
      state.itemStyles.length !== freshState.itemStyles.length ||
      state.inventory.length !== freshState.inventory.length;

    if (staleDemoData) {
      store.resetDemo();
    }
  }, [state.inventory.length, state.itemStyles.length, state.series.length, store]);

  const value = useMemo(() => ({ ...store, state }), [state, store]);

  return <BlindBoxContext.Provider value={value}>{children}</BlindBoxContext.Provider>;
}

export function useBlindBox(): BlindBoxContextValue {
  const context = useContext(BlindBoxContext);
  if (!context) {
    throw new Error("useBlindBox must be used within BlindBoxProvider");
  }
  return context;
}
