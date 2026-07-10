import { PackageOpen, RefreshCw, Send, Sparkles } from "lucide-react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { useBlindBox } from "../domain/store";
import { getCompletionProgress, getMaxOpenQuantity } from "../domain/rules";
import { countBySeries, formatCurrency } from "./pageUtils";

export function HomePage({ navigate }: { navigate: Navigate }) {
  const { state } = useBlindBox();
  const featured = state.series[0];
  const progress = getCompletionProgress(state, featured.id);

  return (
    <div className="page">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">Online Opening + Real Shipping</p>
            <h1>买实体盲盒，也能在线开盒、收藏、兑换。</h1>
            <p>
              直接购买保留未拆封仪式感；线上开盒立即揭晓结果，进入系列收藏柜，满足条件后可用心愿池兑换。
            </p>
            <div className="inline-actions">
              <Button onClick={() => navigate({ name: "seriesDetail", seriesId: featured.id })}>查看主推系列</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId: featured.id })}>
                立即线上开盒
              </Button>
            </div>
          </div>
          <div className="hero-art" style={{ background: featured.image }}>
            BOX
          </div>
        </div>
      </section>

      <section className="section-band">
        <p className="eyebrow">Rules</p>
        <h2>线上开盒规则不藏起来</h2>
        <div className="grid grid-4">
          {[
            { icon: PackageOpen, title: "立即显示款式", text: "付款后线上揭晓具体样式和稀有度。" },
            { icon: Sparkles, title: "进入系列收藏柜", text: "开盒结果只计入对应系列，不跨系列混用。" },
            { icon: RefreshCw, title: "满足条件可兑换", text: "次数给资格，暂存商品作为兑换成本。" },
            { icon: Send, title: "满意款合并发货", text: "已开盒具体款和未拆封订单清楚区分。" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title}>
                <Icon color="#37aea7" size={24} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="grid grid-3">
        {state.series.map((item) => {
          const itemProgress = getCompletionProgress(state, item.id);
          return (
            <Card key={item.id}>
              <div className="series-art" style={{ background: item.image, minHeight: 150 }}>
                {item.name.slice(0, 2)}
              </div>
              <p className="eyebrow">{item.releaseLabel}</p>
              <h3>{item.name}</h3>
              <p>{item.subtitle}</p>
              <div className="stat-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
                <div className="stat">
                  单盒<strong>{formatCurrency(item.price)}</strong>
                </div>
                <div className="stat">
                  可开<strong>{getMaxOpenQuantity(state, item.id)}</strong>
                </div>
              </div>
              <ProgressBar
                detail={`${itemProgress.ownedStyles}/${itemProgress.totalStyles}`}
                label={`已收集 ${countBySeries(state, item.id)} 件`}
                value={itemProgress.percent}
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
