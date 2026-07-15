import type { Navigate } from "../App";
import cyberStreetLineup from "../assets/cyber-street-lineup.webp";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProductArtwork } from "../components/ProductArtwork";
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
  const lineupArtwork = series.id === "cyber-street" ? cyberStreetLineup : "/artwork-unavailable.webp";

  return (
    <div className={`page page-series-detail theme-${series.id}`}>
      <section className="series-detail-hero">
        <div className="series-detail-layout">
          <div className="series-detail-copy">
            <p className="eyebrow">{series.releaseLabel}</p>
            <h1>{series.name}</h1>
            <p>{series.description}</p>
            <div className="inline-actions">
              <Button onClick={() => navigate({ name: "sealedPurchase", seriesId })}>盲盒直购</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId })}>
                在线开盒
              </Button>
            </div>
          </div>
          <ProductArtwork
            alt={`${series.name}系列潮玩阵容`}
            className="series-lineup-artwork"
            fallback={series.name}
            src={lineupArtwork}
          />
        </div>
        <div className="series-commerce-panel" aria-label="系列商品统计">
          <div>
            <span>单盒价格</span>
            <strong>{formatCurrency(series.price)}</strong>
          </div>
          <div>
            <span>款式数量</span>
            <strong>{styles.length}</strong>
          </div>
          <div>
            <span>在线开盒池</span>
            <strong>{availableOnline}</strong>
          </div>
          <div>
            <span>已收集</span>
            <strong>{progress.ownedStyles}/{progress.totalStyles}</strong>
          </div>
          <div>
            <span>直购库存</span>
            <strong>{availableSealed}</strong>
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
      </section>

      <section className="catalog-section">
        <div className="section-title-row">
          <div>
            <h2>款式图鉴</h2>
            <p>展示本系列不同稀有度的商品样式，后续可替换为真实产品图。</p>
          </div>
        </div>
        <div className="grid grid-4">
          {styles.map((style, index) => (
            <Card className={`collectible-card collectible-${style.rarity}`} key={style.id}>
              <span className="collectible-number">No. {String(index + 1).padStart(2, "0")}</span>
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
