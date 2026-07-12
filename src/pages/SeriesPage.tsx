import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { useBlindBox } from "../domain/store";
import { getAvailableInventory, getCompletionProgress, getMaxOpenQuantity, getStylesForSeries } from "../domain/rules";
import { formatCurrency } from "./pageUtils";

export function SeriesPage({ navigate }: { navigate: Navigate }) {
  const { state } = useBlindBox();

  return (
    <div className="page page-series">
      <section className="section-band series-index-hero">
        <h1>全部主题盲盒系列</h1>
        <p className="eyebrow">All Theme Series</p>
        <p>
          先选择主题系列，再选择未拆封购买或线上开盒。开盒、兑换、集齐奖励都按系列独立计算，适合动漫/IP、原创潮玩、联名和限定主题。
        </p>
      </section>
      <section className="grid grid-2 series-shelf-grid">
        {state.series.map((item) => {
          const styles = getStylesForSeries(state, item.id);
          const progress = getCompletionProgress(state, item.id);
          return (
            <Card className="series-card shelf-card" key={item.id}>
              <div className="series-list-art" style={{ background: item.image }}>
                <span>{item.name.slice(0, 2)}</span>
              </div>
              <p className="series-card-tag">{item.releaseLabel}</p>
              <div className="series-card-copy">
                <h2>{item.name}</h2>
                <p>{item.description}</p>
              </div>
              <div className="stat-row">
                <div className="stat">
                  单盒<strong>{formatCurrency(item.price)}</strong>
                </div>
                <div className="stat">
                  款式<strong>{styles.length}</strong>
                </div>
                <div className="stat">
                  开盒池<strong>{getAvailableInventory(state, item.id, "online").length}</strong>
                </div>
                <div className="stat">
                  剩余额度<strong>{getMaxOpenQuantity(state, item.id)}</strong>
                </div>
              </div>
              <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="系列收集进度" value={progress.percent} />
              <div className="card-actions">
                <Button onClick={() => navigate({ name: "seriesDetail", seriesId: item.id })}>查看系列</Button>
                <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId: item.id })}>
                  在线开盒
                </Button>
              </div>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
