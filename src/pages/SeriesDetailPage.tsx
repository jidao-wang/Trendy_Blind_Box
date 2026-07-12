import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { RarityBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getAvailableInventory, getCompletionProgress, getSeriesById, getStylesForSeries } from "../domain/rules";
import { formatCurrency } from "./pageUtils";

export function SeriesDetailPage({ navigate, seriesId }: { navigate: Navigate; seriesId: string }) {
  const { state } = useBlindBox();
  const series = getSeriesById(state, seriesId);
  const styles = getStylesForSeries(state, seriesId);
  const progress = getCompletionProgress(state, seriesId);
  const availableOnline = getAvailableInventory(state, seriesId, "online").length;
  const availableSealed = getAvailableInventory(state, seriesId, "sealed").length;

  return (
    <div className={`page page-series-detail theme-${series.id}`}>
      <section className="hero-panel series-detail-hero">
        <div className="hero-grid">
          <div className="series-detail-copy">
            <h1>{series.name}</h1>
            <p className="eyebrow">{series.releaseLabel}</p>
            <p>{series.description}</p>
            <div className="inline-actions">
              <Button onClick={() => navigate({ name: "sealedPurchase", seriesId })}>盲盒直购</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId })}>
                在线开盒
              </Button>
            </div>
          </div>
          <div className="series-art" style={{ background: series.image }}>
            {formatCurrency(series.price)}
          </div>
        </div>
      </section>

      <section className="series-story-section">
        <Card className="series-story-card">
          <h2>系列说明</h2>
          <p>{series.subtitle}</p>
          <p>
            这个系列按具体款式收集：线上开盒会进入本系列收藏柜，盲盒直购则保持未拆封随机发货。集齐进度、兑换资格和奖励只在本系列内计算。
          </p>
        </Card>
        <div className="stat-row series-detail-stats">
          <div className="stat">
            单盒价格<strong>{formatCurrency(series.price)}</strong>
          </div>
          <div className="stat">
            款式数量<strong>{styles.length}</strong>
          </div>
          <div className="stat">
            在线开盒池<strong>{availableOnline}</strong>
          </div>
          <div className="stat">
            已收集<strong>{progress.ownedStyles}/{progress.totalStyles}</strong>
          </div>
          <div className="stat">
            直购库存<strong>{availableSealed}</strong>
          </div>
        </div>
      </section>

      <section className="catalog-section">
        <div className="section-title-row">
          <div>
            <h2>款式图鉴</h2>
            <p>展示本系列不同稀有度的商品样式，后续可替换为真实产品图。</p>
          </div>
        </div>
        <div className="grid grid-4">
          {styles.map((style) => (
            <Card className={`collectible-card collectible-${style.rarity}`} key={style.id}>
              <div className="style-token">{style.image}</div>
              <h3>{style.name}</h3>
              <RarityBadge rarity={style.rarity} />
              <p>{style.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
