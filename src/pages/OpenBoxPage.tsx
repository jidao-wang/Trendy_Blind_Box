import { useMemo, useState } from "react";
import type { Navigate } from "../App";
import cyberStreetSealed from "../assets/cyber-street-sealed.webp";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { ProgressBar } from "../components/ProgressBar";
import { ProductArtwork } from "../components/ProductArtwork";
import { QuantityInput } from "../components/QuantityInput";
import { RarityBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getAvailableInventory, getCompletionProgress, getMaxOpenQuantity, getSeriesById, getStyleById } from "../domain/rules";
import type { OpenResult, Rarity } from "../domain/types";
import { rarityLabels } from "./pageUtils";

const rarityOrder: Rarity[] = ["basic", "advanced", "rare", "secret"];

export function OpenBoxPage({ navigate, seriesId }: { navigate: Navigate; seriesId: string }) {
  const { state, openOnline } = useBlindBox();
  const series = getSeriesById(state, seriesId);
  const maxQuantity = getMaxOpenQuantity(state, seriesId);
  const progress = getCompletionProgress(state, seriesId);
  const availableOnline = getAvailableInventory(state, seriesId, "online").length;
  const [quantity, setQuantity] = useState(1);
  const [results, setResults] = useState<OpenResult[]>([]);
  const [revealed, setRevealed] = useState(0);
  const [message, setMessage] = useState("");
  const [isResultDialogOpen, setIsResultDialogOpen] = useState(false);
  const safeQuantity = Math.min(Math.max(quantity, 1), Math.max(maxQuantity, 1));
  const sealedArtwork = series.id === "cyber-street" ? cyberStreetSealed : "/artwork-unavailable.webp";

  const resultStyles = useMemo(
    () => results.map((result) => ({ result, style: getStyleById(state, result.styleId) })),
    [results, state],
  );

  function handleOpen() {
    try {
      const opened = openOnline(seriesId, safeQuantity);
      setResults(opened);
      setRevealed(0);
      setMessage("");
      setIsResultDialogOpen(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "开盒失败");
      setIsResultDialogOpen(false);
    }
  }

  const revealContent =
    results.length > 0 ? (
      <div className="reveal-section open-result-reveal">
        <div className="toolbar reveal-toolbar">
          <Button variant="secondary" onClick={() => setRevealed((value) => Math.min(results.length, value + 1))}>
            逐个揭晓
          </Button>
          <Button variant="secondary" onClick={() => setRevealed(results.length)}>
            一键全部揭晓
          </Button>
        </div>
        <div className="grid grid-4 reveal-grid">
          {resultStyles.map(({ result, style }, index) => {
            const isRevealed = index < revealed;
            return (
              <div className={`reveal-card ${isRevealed ? `revealed collectible-${style.rarity}` : ""}`.trim()} key={result.collectionId}>
                {isRevealed ? (
                  <>
                    <div className="style-token">{style.image}</div>
                    <div>
                      <h3>{style.name}</h3>
                      <RarityBadge rarity={style.rarity} />
                      <p>{style.description}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="eyebrow">Blind Box</p>
                    <h3>等待揭晓</h3>
                    <p>这个结果已进入收藏柜，揭晓后可查看具体款式。</p>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    ) : null;

  if (maxQuantity < 1) {
    return (
      <EmptyState
        action={<Button onClick={() => navigate({ name: "seriesDetail", seriesId })}>返回系列详情</Button>}
        description="当前线上开盒池库存或你的剩余额度不足，可以稍后再试。"
        title={`${series.name} 暂时不能线上开盒`}
      />
    );
  }

  return (
    <div className={`page page-open-box theme-${series.id}`}>
      <section className="section-band open-stage">
        <div className="open-stage-layout">
          <div className="open-stage-copy">
            <p className="eyebrow">Online Opening</p>
            <h1>{series.name} 线上开盒</h1>
            <p>本次可选择 1 到 {maxQuantity} 个。付款后立即揭晓具体款式，并进入该系列收藏柜。</p>
            <div className="open-purchase-console">
              <QuantityInput
                id="open-qty"
                label="本次开盒数量"
                max={maxQuantity}
                min={1}
                value={safeQuantity}
                onChange={setQuantity}
              />
              <div className="open-purchase-summary">
                <span>本次开盒</span>
                <strong>{safeQuantity} 盒</strong>
              </div>
              <Button onClick={handleOpen}>模拟付款并开盒</Button>
            </div>
            <Button variant="ghost" onClick={() => navigate({ name: "seriesDetail", seriesId })}>
              查看系列规则
            </Button>
          </div>
          <ProductArtwork
            alt={`${series.name}密封盲盒包装`}
            className="open-product-artwork artwork-contain"
            fallback={series.name}
            src={sealedArtwork}
          />
        </div>
        {message ? <div className={message.includes("失败") ? "message error" : "message"}>{message}</div> : null}
      </section>

      <section className="open-rules-grid">
        <Card className="open-rule-card">
          <h2>线上开盒规则</h2>
          <p>付款后立即显示具体款式，结果进入本系列收藏柜；满足次数和暂存商品条件后，可进入同系列心愿池兑换。</p>
          <div className="grid open-rule-stats">
            <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="集齐进度" value={progress.percent} />
            <div className="stat">
              线上开盒池<strong>{availableOnline}</strong>
            </div>
            <div className="stat">
              本次最多可开<strong>{maxQuantity}</strong>
            </div>
          </div>
        </Card>
        <Card className="probability-card">
          <h2>概率公示</h2>
          <p>实际抽取会以当前线上开盒池可用库存为准，某个稀有度当前无库存时不会被抽出。</p>
          <div className="grid grid-4 probability-grid">
            {rarityOrder.map((rarity) => (
              <div className="stat" key={rarity}>
                {rarityLabels[rarity]}
                <strong>{series.probabilities[rarity]}%</strong>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <Card className="open-note-card">
        <h2>确认前请注意</h2>
        <p>线上开盒结果会显示具体款式，直接进入收藏柜；直接购买未拆封盲盒不参与兑换权益。</p>
      </Card>

      {isResultDialogOpen && results.length > 0 ? (
        <div aria-labelledby="open-result-title" aria-modal="true" className="modal-backdrop" role="dialog">
          <div className="modal-card open-result-modal">
            <p className="eyebrow">Open Result</p>
            <h2 id="open-result-title">开盒结果</h2>
            <div className="message">开盒成功，结果已进入本系列收藏柜。</div>
            {revealContent}
            <div className="card-actions">
              <Button variant="ghost" onClick={() => setIsResultDialogOpen(false)}>
                继续开盒
              </Button>
              <Button onClick={() => navigate({ name: "cabinet", seriesId })}>进入本系列收藏柜</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
