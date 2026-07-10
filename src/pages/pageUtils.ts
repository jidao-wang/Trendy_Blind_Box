import type { AppState, CollectionStatus, Rarity } from "../domain/types";
import { getStyleById } from "../domain/rules";

export const rarityLabels: Record<Rarity, string> = {
  basic: "基础款",
  advanced: "进阶款",
  rare: "稀有款",
  secret: "隐藏款",
};

export const statusLabels: Record<CollectionStatus, string> = {
  stored: "暂存中",
  shipping: "待发货",
  shipped: "已发货",
  exchanged: "已兑换",
};

export function formatCurrency(value: number) {
  return `¥${value}`;
}

export function styleName(state: AppState, styleId: string) {
  return getStyleById(state, styleId).name;
}

export function styleToken(state: AppState, styleId: string) {
  return getStyleById(state, styleId).image;
}

export function countBySeries(state: AppState, seriesId: string) {
  return state.collections.filter((item) => item.seriesId === seriesId && item.status !== "exchanged").length;
}
