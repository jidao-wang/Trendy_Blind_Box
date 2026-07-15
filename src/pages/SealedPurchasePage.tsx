import { useState } from "react";
import type { Navigate } from "../App";
import cyberStreetSealed from "../assets/cyber-street-sealed.webp";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { QuantityInput } from "../components/QuantityInput";
import { ProductArtwork } from "../components/ProductArtwork";
import { useBlindBox } from "../domain/store";
import { getAvailableInventory, getSeriesById } from "../domain/rules";
import { formatCurrency } from "./pageUtils";

export function SealedPurchasePage({ navigate, seriesId }: { navigate: Navigate; seriesId: string }) {
  const { state, buySealed } = useBlindBox();
  const series = getSeriesById(state, seriesId);
  const availableSealed = getAvailableInventory(state, seriesId, "sealed").length;
  const maxQuantity = Math.min(8, availableSealed);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [completed, setCompleted] = useState(false);
  const safeQuantity = Math.min(Math.max(quantity, 1), Math.max(maxQuantity, 1));
  const sealedArtwork = series.id === "cyber-street" ? cyberStreetSealed : "/artwork-unavailable.webp";

  function handleSealedBuy() {
    try {
      buySealed(seriesId, safeQuantity);
      setMessage("已生成盲盒直购订单，具体款式保持未知，后续可在订单中心查看。");
      setCompleted(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "购买失败");
      setCompleted(false);
    }
  }

  if (maxQuantity < 1) {
    return (
      <EmptyState
        action={<Button onClick={() => navigate({ name: "seriesDetail", seriesId })}>返回系列详情</Button>}
        description="当前系列未拆封盲盒库存不足，可以稍后再试或选择其他系列。"
        title={`${series.name} 暂时不能直购`}
      />
    );
  }

  return (
    <div className={`page page-sealed-purchase theme-${series.id}`}>
      <section className="sealed-order-hero">
        <div className="sealed-order-layout">
          <div className="sealed-order-copy">
            <p className="eyebrow">Sealed Order</p>
            <h1>{series.name} 盲盒购买</h1>
            <p>
              保留盲盒未知感，按系列随机发出库存中的实体盒；网页不会显示具体款式，也不计入线上开盒次数、兑换权益和收藏柜进度。
            </p>
            <div className="sealed-hero-summary">
              <span>单盒 {formatCurrency(series.price)}</span>
              <span>库存 {availableSealed}</span>
              <strong>款式保持未知</strong>
            </div>
          </div>
          <ProductArtwork
            alt={`${series.name}密封盲盒包装`}
            className="sealed-product-artwork artwork-contain"
            fallback={series.name}
            src={sealedArtwork}
          />
        </div>
      </section>

      {message && !completed ? <div className="message error">{message}</div> : null}
      {completed ? (
        <div aria-labelledby="sealed-order-complete-title" aria-modal="true" className="modal-backdrop" role="dialog">
          <div className="modal-card order-complete-modal">
            <p className="eyebrow">Order Complete</p>
            <h2 id="sealed-order-complete-title">订单已完成</h2>
            <p>{message}</p>
            <div className="stat-row sealed-complete-stats">
              <div className="stat">
                系列<strong>{series.name}</strong>
              </div>
              <div className="stat">
                数量<strong>{safeQuantity}</strong>
              </div>
              <div className="stat">
                款式<strong>保持未知</strong>
              </div>
            </div>
            <div className="card-actions">
              <Button onClick={() => navigate({ name: "orders" })}>查看订单中心</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "series" })}>
                继续逛
              </Button>
              <Button variant="ghost" onClick={() => setCompleted(false)}>
                关闭
              </Button>
            </div>
          </div>
        </div>
      ) : null}

      <Card className="sealed-purchase-card sealed-purchase-form">
        <div className="sealed-purchase-layout">
          <div>
            <h2>确认购买信息</h2>
            <p>
              本页只处理未拆封实物购买。付款后生成待发货订单，商品仍保持盲盒属性，不提前展示抽中的款式。
            </p>
            <div className="stat-row sealed-stats">
              <div className="stat">
                单盒价格<strong>{formatCurrency(series.price)}</strong>
              </div>
              <div className="stat">
                当前库存<strong>{availableSealed}</strong>
              </div>
              <div className="stat">
                小计<strong>{formatCurrency(series.price * safeQuantity)}</strong>
              </div>
            </div>
          </div>
          <div className="sealed-purchase-controls">
            <QuantityInput
              id="sealed-qty"
              label="所购潮玩盲盒数"
              max={maxQuantity}
              min={1}
              value={safeQuantity}
              onChange={setQuantity}
            />
            <Button onClick={handleSealedBuy}>确认购买</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
