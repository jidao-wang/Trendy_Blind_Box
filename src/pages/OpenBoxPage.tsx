import { useMemo, useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { QuantityInput } from "../components/QuantityInput";
import { RarityBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getMaxOpenQuantity, getSeriesById, getStyleById } from "../domain/rules";
import type { OpenResult } from "../domain/types";

export function OpenBoxPage({ navigate, seriesId }: { navigate: Navigate; seriesId: string }) {
  const { state, openOnline } = useBlindBox();
  const series = getSeriesById(state, seriesId);
  const maxQuantity = getMaxOpenQuantity(state, seriesId);
  const [quantity, setQuantity] = useState(1);
  const [results, setResults] = useState<OpenResult[]>([]);
  const [revealed, setRevealed] = useState(0);
  const [message, setMessage] = useState("");
  const safeQuantity = Math.min(Math.max(quantity, 1), Math.max(maxQuantity, 1));

  const resultStyles = useMemo(
    () => results.map((result) => ({ result, style: getStyleById(state, result.styleId) })),
    [results, state],
  );

  function handleOpen() {
    try {
      const opened = openOnline(seriesId, safeQuantity);
      setResults(opened);
      setRevealed(0);
      setMessage("开盒成功，结果已进入本系列收藏柜。");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "开盒失败");
    }
  }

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
    <div className="page">
      <section className="section-band">
        <p className="eyebrow">Online Opening</p>
        <h1>{series.name} 线上开盒</h1>
        <p>本次可选择 1 到 {maxQuantity} 个。开盒后立即显示具体款式，并进入该系列收藏柜。</p>
        <div className="toolbar">
          <QuantityInput id="open-qty" label="本次开盒数量" max={maxQuantity} min={1} value={safeQuantity} onChange={setQuantity} />
          <Button onClick={handleOpen}>模拟付款并开盒</Button>
          <Button variant="ghost" onClick={() => navigate({ name: "seriesDetail", seriesId })}>
            查看系列规则
          </Button>
        </div>
        {message ? <div className={message.includes("失败") ? "message error" : "message"}>{message}</div> : null}
      </section>

      {results.length > 0 ? (
        <section className="page">
          <div className="toolbar">
            <Button variant="secondary" onClick={() => setRevealed((value) => Math.min(results.length, value + 1))}>
              逐个揭晓
            </Button>
            <Button variant="secondary" onClick={() => setRevealed(results.length)}>
              一键全部揭晓
            </Button>
            <Button onClick={() => navigate({ name: "cabinet", seriesId })}>进入本系列收藏柜</Button>
          </div>
          <div className="grid grid-4">
            {resultStyles.map(({ result, style }, index) => {
              const isRevealed = index < revealed;
              return (
                <div className={`reveal-card ${isRevealed ? "revealed" : ""}`.trim()} key={result.collectionId}>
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
        </section>
      ) : (
        <Card>
          <h2>确认前请注意</h2>
          <p>线上开盒结果会显示具体款式，直接进入收藏柜；直接购买未拆封盲盒不参与兑换权益。</p>
        </Card>
      )}
    </div>
  );
}
