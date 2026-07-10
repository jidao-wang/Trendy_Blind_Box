import { useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ProgressBar } from "../components/ProgressBar";
import { RarityBadge, StatusBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getCompletionProgress, getExchangeOptions, getSeriesById, getStyleById } from "../domain/rules";
import type { CollectionStatus } from "../domain/types";
import { rarityLabels } from "./pageUtils";

const filters: Array<CollectionStatus | "all"> = ["all", "stored", "shipping", "shipped", "exchanged"];

export function CabinetPage({ navigate, seriesId }: { navigate: Navigate; seriesId?: string }) {
  const { state, addToShipping } = useBlindBox();
  const [filter, setFilter] = useState<CollectionStatus | "all">("all");

  if (!seriesId) {
    return (
      <div className="page">
        <section>
          <p className="eyebrow">Collection Cabinet</p>
          <h1>我的收藏柜</h1>
          <p>收藏柜按系列分组，开盒、兑换、集齐奖励都只在对应系列内计算。</p>
        </section>
        <section className="grid grid-2">
          {state.series.map((item) => {
            const progress = getCompletionProgress(state, item.id);
            const count = state.collections.filter((collection) => collection.seriesId === item.id).length;
            return (
              <Card key={item.id}>
                <h2>{item.name}</h2>
                <p>{item.subtitle}</p>
                <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="有效收藏进度" value={progress.percent} />
                <div className="stat">
                  收藏柜商品<strong>{count}</strong>
                </div>
                <Button onClick={() => navigate({ name: "cabinet", seriesId: item.id })}>进入系列收藏柜</Button>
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
  const collections = state.collections.filter(
    (item) => item.seriesId === seriesId && (filter === "all" || item.status === filter),
  );

  return (
    <div className="page">
      <section>
        <p className="eyebrow">Series Cabinet</p>
        <h1>{series.name} 收藏柜</h1>
        <p>满意款可加入发货清单；暂存商品在满足次数和库存条件后可进入兑换。</p>
      </section>
      <section className="stat-row">
        {(["basic", "advanced", "rare", "secret"] as const).map((rarity) => (
          <div className="stat" key={rarity}>
            {rarityLabels[rarity]}开盒次数<strong>{counters[rarity] ?? 0}</strong>
          </div>
        ))}
      </section>
      <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="集齐进度" value={progress.percent} />
      <div className="tabs">
        {filters.map((item) => (
          <Button key={item} variant={filter === item ? "primary" : "ghost"} onClick={() => setFilter(item)}>
            {item === "all" ? "全部" : item}
          </Button>
        ))}
      </div>
      {collections.length === 0 ? (
        <EmptyState description="当前筛选下没有藏品，可以先去线上开盒。" title="暂无藏品" />
      ) : (
        <section className="grid grid-3">
          {collections.map((item) => {
            const style = getStyleById(state, item.styleId);
            const canExchange = getExchangeOptions(state, seriesId, item.id).length > 0;
            return (
              <Card key={item.id}>
                <div className="item-row">
                  <div className="style-token">{style.image}</div>
                  <div>
                    <h3>{style.name}</h3>
                    <div className="inline-actions">
                      <RarityBadge rarity={style.rarity} />
                      <StatusBadge status={item.status} />
                    </div>
                  </div>
                </div>
                <p>{style.description}</p>
                <div className="card-actions">
                  <Button disabled={item.status !== "stored"} onClick={() => addToShipping(item.id)}>
                    加入发货
                  </Button>
                  <Button
                    disabled={!canExchange}
                    variant="secondary"
                    onClick={() => navigate({ name: "exchange", seriesId, collectionId: item.id })}
                  >
                    去兑换
                  </Button>
                </div>
              </Card>
            );
          })}
        </section>
      )}
    </div>
  );
}
