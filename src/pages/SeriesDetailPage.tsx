import { useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { QuantityInput } from "../components/QuantityInput";
import { RarityBadge } from "../components/Badge";
import { ProgressBar } from "../components/ProgressBar";
import { useBlindBox } from "../domain/store";
import {
  getAvailableInventory,
  getCompletionProgress,
  getMaxOpenQuantity,
  getSeriesById,
  getStylesForSeries,
} from "../domain/rules";
import type { Rarity } from "../domain/types";
import { formatCurrency, rarityLabels } from "./pageUtils";

const rarityOrder: Rarity[] = ["basic", "advanced", "rare", "secret"];

export function SeriesDetailPage({ navigate, seriesId }: { navigate: Navigate; seriesId: string }) {
  const blindBox = useBlindBox();
  const { state, buySealed } = blindBox;
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const series = getSeriesById(state, seriesId);
  const styles = getStylesForSeries(state, seriesId);
  const progress = getCompletionProgress(state, seriesId);
  const maxOpen = getMaxOpenQuantity(state, seriesId);

  function handleSealedBuy() {
    try {
      buySealed(seriesId, quantity);
      setMessage("已生成未拆封盲盒订单，具体款式不会在网页展示。");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "购买失败");
    }
  }

  return (
    <div className="page">
      <section className="hero-panel">
        <div className="hero-grid">
          <div>
            <p className="eyebrow">{series.releaseLabel}</p>
            <h1>{series.name}</h1>
            <p>{series.description}</p>
            <div className="inline-actions">
              <Button onClick={handleSealedBuy}>购买未拆封盲盒</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId })}>
                线上开盒
              </Button>
            </div>
          </div>
          <div className="series-art" style={{ background: series.image }}>
            {formatCurrency(series.price)}
          </div>
        </div>
      </section>

      {message ? <div className="message">{message}</div> : null}

      <section className="split">
        <div className="grid">
          <Card>
            <h2>购买方式</h2>
            <p>直接购买发未拆封实体盲盒，不显示具体款式；线上开盒会揭晓结果并进入本系列收藏柜。</p>
            <QuantityInput id="sealed-qty" label="未拆封购买数量" max={8} min={1} value={quantity} onChange={setQuantity} />
            <div className="card-actions">
              <Button onClick={handleSealedBuy}>确认模拟购买</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId })}>
                改为线上开盒
              </Button>
            </div>
          </Card>
          <Card>
            <h2>概率公示</h2>
            <div className="grid grid-4">
              {rarityOrder.map((rarity) => (
                <div className="stat" key={rarity}>
                  {rarityLabels[rarity]}
                  <strong>{series.probabilities[rarity]}%</strong>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <Card>
          <h2>本系列状态</h2>
          <div className="grid">
            <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="集齐进度" value={progress.percent} />
            <div className="stat">
              线上开盒池<strong>{getAvailableInventory(state, seriesId, "online").length}</strong>
            </div>
            <div className="stat">
              本次最多可开<strong>{maxOpen}</strong>
            </div>
            <p>规则：开盒后显示具体款式，结果进入收藏柜；满足次数和暂存商品条件后可兑换。</p>
          </div>
        </Card>
      </section>

      <section>
        <h2>款式图鉴</h2>
        <div className="grid grid-4">
          {styles.map((style) => (
            <Card key={style.id}>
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
