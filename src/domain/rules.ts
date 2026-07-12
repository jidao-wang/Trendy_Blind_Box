import type {
  AppState,
  BlindBoxSeries,
  CollectionItem,
  CompletionProgress,
  ExchangeOption,
  InventoryItem,
  ItemStyle,
  Rarity,
  SalesChannel,
} from "./types";

const rarityValues: Record<Rarity, number> = {
  basic: 1,
  advanced: 2,
  rare: 3,
  secret: 0,
};

const rarityLabels: Record<Rarity, string> = {
  basic: "基础款",
  advanced: "进阶款",
  rare: "稀有款",
  secret: "隐藏款",
};

const rarityOrder: Rarity[] = ["basic", "advanced", "rare", "secret"];

export function getSeriesById(state: AppState, seriesId: string): BlindBoxSeries {
  const found = state.series.find((item) => item.id === seriesId);
  if (!found) {
    throw new Error(`Series not found: ${seriesId}`);
  }
  return found;
}

export function getStyleById(state: AppState, styleId: string): ItemStyle {
  const found = state.itemStyles.find((item) => item.id === styleId);
  if (!found) {
    throw new Error(`Style not found: ${styleId}`);
  }
  return found;
}

export function getStylesForSeries(state: AppState, seriesId: string): ItemStyle[] {
  return state.itemStyles.filter((style) => style.seriesId === seriesId);
}

export function getAvailableInventory(
  state: AppState,
  seriesId: string,
  channel: SalesChannel,
): InventoryItem[] {
  return state.inventory
    .filter((item) => item.seriesId === seriesId && item.channel === channel && item.status === "available")
    .sort((left, right) => left.id.localeCompare(right.id));
}

export function getMaxOpenQuantity(state: AppState, seriesId: string): number {
  const targetSeries = getSeriesById(state, seriesId);
  const allowance = state.userAllowances.find((item) => item.seriesId === seriesId);
  const remainingAllowance = Math.max(0, targetSeries.openingLimit - (allowance?.used ?? 0));
  const availableOnlineInventory = getAvailableInventory(state, seriesId, "online").length;
  return Math.min(remainingAllowance, availableOnlineInventory, targetSeries.perOrderCap);
}

export function drawInventoryItems(
  state: AppState,
  seriesId: string,
  channel: SalesChannel,
  quantity: number,
): InventoryItem[] {
  if (quantity < 1) {
    return [];
  }
  return getAvailableInventory(state, seriesId, channel).slice(0, quantity);
}

function pickWeightedRarity(
  series: BlindBoxSeries,
  availableItems: InventoryItem[],
  random: () => number,
): Rarity {
  const availableRarities = new Set(availableItems.map((item) => item.rarity));
  const weightedRarities = rarityOrder
    .map((rarity) => ({ rarity, weight: availableRarities.has(rarity) ? series.probabilities[rarity] : 0 }))
    .filter((item) => item.weight > 0);
  const totalWeight = weightedRarities.reduce((total, item) => total + item.weight, 0);

  if (totalWeight <= 0) {
    return availableItems[0].rarity;
  }

  let roll = random() * totalWeight;
  for (const item of weightedRarities) {
    if (roll < item.weight) {
      return item.rarity;
    }
    roll -= item.weight;
  }

  return weightedRarities[weightedRarities.length - 1].rarity;
}

export function drawOnlineInventoryItems(
  state: AppState,
  seriesId: string,
  quantity: number,
  random: () => number = Math.random,
): InventoryItem[] {
  const series = getSeriesById(state, seriesId);
  let remainingItems = getAvailableInventory(state, seriesId, "online");
  const selectedItems: InventoryItem[] = [];

  for (let index = 0; index < quantity && remainingItems.length > 0; index += 1) {
    const rarity = pickWeightedRarity(series, remainingItems, random);
    const candidates = remainingItems.filter((item) => item.rarity === rarity);
    const pool = candidates.length > 0 ? candidates : remainingItems;
    const selectedIndex = Math.min(Math.floor(random() * pool.length), pool.length - 1);
    const selected = pool[selectedIndex];
    selectedItems.push(selected);
    remainingItems = remainingItems.filter((item) => item.id !== selected.id);
  }

  return selectedItems;
}

export function getRarityValue(rarity: Rarity): number {
  return rarityValues[rarity];
}

function getCollectionById(state: AppState, collectionId: string): CollectionItem | undefined {
  return state.collections.find((item) => item.id === collectionId);
}

function getAvailableTargetStyles(state: AppState, seriesId: string, maxValue: number): ItemStyle[] {
  const availableStyleIds = new Set(
    getAvailableInventory(state, seriesId, "online").map((inventoryItem) => inventoryItem.styleId),
  );
  return getStylesForSeries(state, seriesId)
    .filter((style) => style.rarity !== "secret")
    .filter((style) => getRarityValue(style.rarity) <= maxValue)
    .filter((style) => availableStyleIds.has(style.id));
}

function combinations<T>(items: T[], size: number): T[][] {
  if (size <= 0) {
    return [[]];
  }
  if (items.length < size) {
    return [];
  }
  if (size === 1) {
    return items.map((item) => [item]);
  }

  return items.flatMap((item, index) =>
    combinations(items.slice(index + 1), size - 1).map((rest) => [item, ...rest]),
  );
}

export function getExchangeOptions(
  state: AppState,
  seriesId: string,
  collectionId: string,
): ExchangeOption[] {
  const material = getCollectionById(state, collectionId);
  if (!material || material.seriesId !== seriesId || material.status !== "stored") {
    return [];
  }

  const totalValue = getRarityValue(material.rarity);
  if (totalValue === 0) {
    return [];
  }

  const targets = getAvailableTargetStyles(state, seriesId, totalValue);
  const sameValueOptions = targets
    .filter((style) => getRarityValue(style.rarity) === totalValue)
    .map((style) => ({
      materialCollectionId: collectionId,
      seriesId,
      totalValue,
      label: `换 1 个${rarityLabels[style.rarity]}：${style.name}`,
      targetStyleIds: [style.id],
    }));

  const basicTargets = targets.filter((style) => style.rarity === "basic");
  const downgradeOption =
    totalValue > 1
      ? combinations(basicTargets, totalValue).map((targetStyles) => ({
          materialCollectionId: collectionId,
          seriesId,
          totalValue,
          label: `降级换 ${totalValue} 个基础款`,
          targetStyleIds: targetStyles.map((style) => style.id),
        }))
      : [];

  return [...sameValueOptions, ...downgradeOption];
}

export function getCustomDowngradeExchangeOptions(
  state: AppState,
  seriesId: string,
  collectionId: string,
): ExchangeOption[] {
  const material = getCollectionById(state, collectionId);
  if (!material || material.seriesId !== seriesId || material.status !== "stored") {
    return [];
  }

  const totalValue = getRarityValue(material.rarity);
  if (totalValue <= 1) {
    return [];
  }

  const targets = getAvailableTargetStyles(state, seriesId, totalValue).filter((style) => style.rarity === "basic");
  return combinations(targets, totalValue).map((targetStyles) => ({
    materialCollectionId: collectionId,
    seriesId,
    totalValue,
    label: `降级换 ${totalValue} 个基础款`,
    targetStyleIds: targetStyles.map((style) => style.id),
  }));
}

export function getCompletionProgress(state: AppState, seriesId: string): CompletionProgress {
  const targetStyleIds = getStylesForSeries(state, seriesId)
    .filter((style) => style.rarity !== "secret")
    .map((style) => style.id);
  const effectiveStatuses = new Set(["stored", "shipping", "shipped"]);
  const ownedStyleIds = new Set(
    state.collections
      .filter((item) => item.seriesId === seriesId && effectiveStatuses.has(item.status))
      .map((item) => item.styleId),
  );
  const missingStyleIds = targetStyleIds.filter((styleId) => !ownedStyleIds.has(styleId));
  const totalStyles = targetStyleIds.length;
  const ownedStyles = totalStyles - missingStyleIds.length;

  return {
    seriesId,
    ownedStyles,
    totalStyles,
    percent: totalStyles === 0 ? 0 : Math.round((ownedStyles / totalStyles) * 100),
    missingStyleIds,
    complete: totalStyles > 0 && missingStyleIds.length === 0,
  };
}
