import { useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ProgressBar } from "../components/ProgressBar";
import { RarityBadge, StatusBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getCompletionProgress, getExchangeOptions, getSeriesById, getStyleById, getStylesForSeries } from "../domain/rules";
import type { CollectionItem } from "../domain/types";
import { rarityLabels } from "./pageUtils";

const filters = ["all", "stored", "shipped", "exchanged"] as const;
type CabinetFilter = (typeof filters)[number];
const filterLabels: Record<CabinetFilter, string> = {
  all: "全部",
  stored: "暂存中",
  shipped: "已发货",
  exchanged: "已兑换",
};

export function CabinetPage({ navigate, seriesId }: { navigate: Navigate; seriesId?: string }) {
  const { state, addToShipping } = useBlindBox();
  const [filter, setFilter] = useState<CabinetFilter>("all");
  const [ownershipFilter, setOwnershipFilter] = useState<"owned" | "missing">("owned");
  const [seriesCollectionFilter, setSeriesCollectionFilter] = useState<"all" | "collected" | "uncollected">("all");
  const [shippingDialogOpen, setShippingDialogOpen] = useState(false);

  if (!seriesId) {
    const seriesSummaries = state.series.map((item) => {
      const progress = getCompletionProgress(state, item.id);
      const count = state.collections.filter((collection) => collection.seriesId === item.id).length;
      return {
        item,
        progress,
        count,
        collected: count > 0,
      };
    });
    const visibleSeries = seriesSummaries.filter((summary) => {
      if (seriesCollectionFilter === "collected") {
        return summary.collected;
      }
      if (seriesCollectionFilter === "uncollected") {
        return !summary.collected;
      }
      return true;
    });

    return (
      <div className="page">
        <section className="cabinet-index-hero">
          <h1>我的收藏柜</h1>
          <p className="eyebrow">Collection Cabinet</p>
          <p>收藏柜按系列分组，开盒、兑换、集齐奖励都只在对应系列内计算。</p>
        </section>
        <div className="tabs cabinet-series-tabs" aria-label="系列收集状态筛选">
          <Button variant={seriesCollectionFilter === "all" ? "primary" : "ghost"} onClick={() => setSeriesCollectionFilter("all")}>
            全部系列
          </Button>
          <Button
            variant={seriesCollectionFilter === "collected" ? "primary" : "ghost"}
            onClick={() => setSeriesCollectionFilter("collected")}
          >
            已收集
          </Button>
          <Button
            variant={seriesCollectionFilter === "uncollected" ? "primary" : "ghost"}
            onClick={() => setSeriesCollectionFilter("uncollected")}
          >
            未收集
          </Button>
        </div>
        <section className="grid grid-2">
          {visibleSeries.map(({ item, progress, count, collected }) => {
            return (
              <Card className="shelf-card" key={item.id}>
                <h2>{item.name}</h2>
                <p>{item.subtitle}</p>
                <div className="inline-actions">
                  <span className={`badge ${collected ? "collection-complete-badge" : "collection-missing-badge"}`}>
                    {collected ? "已收集" : "未收集"}
                  </span>
                </div>
                <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="收藏进度" value={progress.percent} />
                <div className="stat">
                  收藏柜商品<strong>{count}</strong>
                </div>
                <div className="card-actions card-actions-centered">
                  <Button onClick={() => navigate({ name: "cabinet", seriesId: item.id })}>进入系列收藏柜</Button>
                </div>
              </Card>
            );
          })}
        </section>
      </div>
    );
  }

  const series = getSeriesById(state, seriesId);
  const progress = getCompletionProgress(state, seriesId);
  const counters = state.openingCounters[seriesId] ?? {};
  const seriesCollectionCount = state.collections.filter((item) => item.seriesId === seriesId).length;
  const seriesCollected = seriesCollectionCount > 0;
  const missingStyles = progress.missingStyleIds.map((styleId) => getStyleById(state, styleId));
  const styles = getStylesForSeries(state, seriesId);
  const collections = state.collections.filter(
    (item) => item.seriesId === seriesId && (filter === "all" || item.status === filter),
  );
  const collectionGroups = Array.from(
    collections
      .reduce<Map<string, CollectionItem[]>>((groups, item) => {
        const key = `${item.styleId}-${item.status}`;
        groups.set(key, [...(groups.get(key) ?? []), item]);
        return groups;
      }, new Map())
      .values(),
  );

  function handleAddToShipping(collectionId: string) {
    addToShipping(collectionId);
    setShippingDialogOpen(true);
  }

  return (
    <div className="page">
      <section className="cabinet-series-hero">
        <h1>{series.name} 收藏柜</h1>
        <p className="eyebrow">Series Cabinet</p>
        <p>满意款可直接申请发货并生成订单；暂存商品在满足次数和库存条件后可进入兑换。</p>
        <div className="inline-actions">
          <span className={`badge ${seriesCollected ? "collection-complete-badge" : "collection-missing-badge"}`}>
            {seriesCollected ? "已收集" : "未收集"}
          </span>
          <Button onClick={() => navigate({ name: "openBox", seriesId })}>去抽盒</Button>
        </div>
      </section>
      <section className="stat-row">
        {(["basic", "advanced", "rare", "secret"] as const).map((rarity) => (
          <div className="stat" key={rarity}>
            {rarityLabels[rarity]}开盒次数<strong>{counters[rarity] ?? 0}</strong>
          </div>
        ))}
      </section>
      <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="收藏进度" value={progress.percent} />
      <div className="tabs cabinet-ownership-tabs" aria-label="收藏状态筛选">
        <Button variant={ownershipFilter === "owned" ? "primary" : "ghost"} onClick={() => setOwnershipFilter("owned")}>
          已拥有
        </Button>
        <Button variant={ownershipFilter === "missing" ? "primary" : "ghost"} onClick={() => setOwnershipFilter("missing")}>
          未拥有
        </Button>
      </div>
      {ownershipFilter === "owned" ? (
        <div className="tabs status-tabs">
          {filters.map((item) => (
            <Button key={item} variant={filter === item ? "primary" : "ghost"} onClick={() => setFilter(item)}>
              {filterLabels[item]}
            </Button>
          ))}
        </div>
      ) : null}
      {ownershipFilter === "missing" ? (
        <section aria-label="未拥有款式" className="grid grid-3">
          {missingStyles.length === 0 ? (
            <EmptyState description="这个系列的常规款式已经集齐，可以查看集齐奖励。" title="已完成常规收集" />
          ) : (
            missingStyles.map((style) => (
              <Card className={`collectible-card missing-style-card collectible-${style.rarity}`} key={style.id}>
                <div className="item-row">
                  <div className="style-token missing-token">{style.image}</div>
                  <div>
                    <h3>{style.name}</h3>
                    <div className="inline-actions">
                      <RarityBadge rarity={style.rarity} />
                      <span className="badge missing-badge">未拥有</span>
                    </div>
                  </div>
                </div>
                <p>{style.description}</p>
                <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId })}>
                  在线开盒
                </Button>
              </Card>
            ))
          )}
        </section>
      ) : collectionGroups.length === 0 ? (
        <EmptyState description="当前筛选下没有藏品，可以先去线上开盒。" title="暂无藏品" />
      ) : (
        <section aria-label="已拥有款式" className="grid grid-3">
          {collectionGroups.map((items) => {
            const representative = items[0];
            const style = getStyleById(state, representative.styleId);
            const shippingCandidate = items.find((item) => item.status === "stored");
            const exchangeCandidate = items.find((item) => getExchangeOptions(state, seriesId, item.id).length > 0);
            return (
              <Card className={`collectible-card collectible-${style.rarity}`} key={`${style.id}-${representative.status}`}>
                <div className="item-row">
                  <div className="style-token">{style.image}</div>
                  <div>
                    <h3>{style.name}</h3>
                    <div className="inline-actions">
                      <RarityBadge rarity={style.rarity} />
                      <StatusBadge status={representative.status} />
                      <span className="badge quantity-badge">持有 {items.length} 个</span>
                    </div>
                  </div>
                </div>
                <p>{style.description}</p>
                <div className="card-actions">
                  {shippingCandidate ? (
                    <Button onClick={() => handleAddToShipping(shippingCandidate.id)}>申请发货</Button>
                  ) : (
                    <Button disabled variant="secondary">
                      {representative.status === "shipping" ? "已申请发货" : "不可发货"}
                    </Button>
                  )}
                  <Button
                    disabled={!exchangeCandidate}
                    variant="secondary"
                    onClick={() => exchangeCandidate && navigate({ name: "exchange", seriesId, collectionId: exchangeCandidate.id })}
                  >
                    去兑换
                  </Button>
                </div>
              </Card>
            );
          })}
        </section>
      )}
      {ownershipFilter === "owned" && styles.length > 0 ? (
        <p className="cabinet-catalog-note">
          本系列共 {styles.length} 个款式，未拥有页可快速查看还缺哪些常规款。
        </p>
      ) : null}
      {shippingDialogOpen ? (
        <div aria-labelledby="shipping-added-title" aria-modal="true" className="modal-backdrop" role="dialog">
          <div className="modal-card shipping-confirm-modal">
            <p className="eyebrow">Shipping Order</p>
            <h2 id="shipping-added-title">已生成发货订单</h2>
            <p>已生成发货订单，可在订单中心查看物流状态。</p>
            <div className="card-actions">
              <Button onClick={() => navigate({ name: "orders" })}>查看订单中心</Button>
              <Button variant="ghost" onClick={() => setShippingDialogOpen(false)}>
                继续查看
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
