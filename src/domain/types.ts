export type Rarity = "basic" | "advanced" | "rare" | "secret";

export type SalesChannel = "sealed" | "online";

export type InventoryStatus = "available" | "locked" | "sold" | "exchanged";

export type CollectionStatus = "stored" | "shipping" | "shipped" | "exchanged";

export type OrderMode = "sealed" | "online" | "exchange" | "shipping" | "reward";

export interface BlindBoxSeries {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  price: number;
  image: string;
  releaseLabel: string;
  openingLimit: number;
  perOrderCap: number;
  rewardName: string;
  probabilities: Record<Rarity, number>;
}

export interface ItemStyle {
  id: string;
  seriesId: string;
  name: string;
  rarity: Rarity;
  image: string;
  description: string;
}

export interface InventoryItem {
  id: string;
  seriesId: string;
  styleId: string;
  rarity: Rarity;
  channel: SalesChannel;
  status: InventoryStatus;
}

export interface CollectionItem {
  id: string;
  seriesId: string;
  styleId: string;
  rarity: Rarity;
  status: CollectionStatus;
  source: "online" | "exchange";
  createdAt: string;
}

export interface OrderItem {
  id: string;
  seriesId: string;
  styleId: string | null;
  rarity: Rarity | null;
  quantity: number;
}

export interface Order {
  id: string;
  mode: OrderMode;
  title: string;
  items: OrderItem[];
  createdAt: string;
  status: string;
}

export interface RewardClaim {
  id: string;
  seriesId: string;
  rewardName: string;
  status: "locked" | "claimable" | "claimed";
  createdAt: string;
}

export type OpeningCounters = Record<string, Partial<Record<Rarity, number>>>;

export interface UserAllowance {
  seriesId: string;
  used: number;
}

export interface AppState {
  series: BlindBoxSeries[];
  itemStyles: ItemStyle[];
  inventory: InventoryItem[];
  collections: CollectionItem[];
  orders: Order[];
  rewardClaims: RewardClaim[];
  openingCounters: OpeningCounters;
  userAllowances: UserAllowance[];
}

export interface ExchangeOption {
  materialCollectionId: string;
  seriesId: string;
  totalValue: number;
  label: string;
  targetStyleIds: string[];
}

export interface CompletionProgress {
  seriesId: string;
  ownedStyles: number;
  totalStyles: number;
  percent: number;
  missingStyleIds: string[];
  complete: boolean;
}

export interface OpenResult {
  collectionId: string;
  seriesId: string;
  styleId: string;
  rarity: Rarity;
}

export interface ExchangeResult {
  materialCollectionId: string;
  createdCollectionIds: string[];
}
