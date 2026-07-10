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
    <div className="page">
      <section>
        <p className="eyebrow">All Series</p>
        <h1>全部盲盒系列</h1>
        <p>先选系列，再选择未拆封购买或线上开盒。开盒、兑换、集齐奖励都按系列独立计算。</p>
      </section>
      <section className="grid grid-2">
        {state.series.map((item) => {
          const styles = getStylesForSeries(state, item.id);
          const progress = getCompletionProgress(state, item.id);
          return (
            <Card key={item.id}>
              <div className="item-row">
                <div className="style-token" style={{ background: item.image }}>
                  {item.name.slice(0, 2)}
                </div>
                <div>
                  <p className="eyebrow">{item.releaseLabel}</p>
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                </div>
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
              <ProgressBar
                detail={`${progress.ownedStyles}/${progress.totalStyles}`}
                label="系列收集进度"
                value={progress.percent}
              />
              <div className="card-actions">
                <Button onClick={() => navigate({ name: "seriesDetail", seriesId: item.id })}>查看系列</Button>
                <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId: item.id })}>
                  去开盒
                </Button>
              </div>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
