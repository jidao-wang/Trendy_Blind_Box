import type { Rarity, CollectionStatus } from "../domain/types";

const rarityLabels: Record<Rarity, string> = {
  basic: "基础款",
  advanced: "进阶款",
  rare: "稀有款",
  secret: "隐藏款",
};

const statusLabels: Record<CollectionStatus, string> = {
  stored: "暂存中",
  shipping: "待发货",
  shipped: "已发货",
  exchanged: "已兑换",
};

export function RarityBadge({ rarity }: { rarity: Rarity }) {
  return <span className={`badge rarity-${rarity}`}>{rarityLabels[rarity]}</span>;
}

export function StatusBadge({ status }: { status: CollectionStatus }) {
  return <span className={`badge status-${status}`}>{statusLabels[status]}</span>;
}
