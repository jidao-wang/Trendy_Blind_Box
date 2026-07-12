import { useMemo, useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { RarityBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getExchangeOptions, getRarityValue, getSeriesById, getStyleById } from "../domain/rules";
import { styleName } from "./pageUtils";

export function ExchangePage({
  navigate,
  seriesId,
  collectionId,
}: {
  navigate: Navigate;
  seriesId: string;
  collectionId?: string;
}) {
  const { state, exchange } = useBlindBox();
  const materials = state.collections.filter((item) => item.seriesId === seriesId && item.status === "stored");
  const [selectedMaterial, setSelectedMaterial] = useState(collectionId ?? materials[0]?.id ?? "");
  const [selectedOption, setSelectedOption] = useState(0);
  const [message, setMessage] = useState("");
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const series = getSeriesById(state, seriesId);
  const material = materials.find((item) => item.id === selectedMaterial);
  const options = useMemo(
    () => (selectedMaterial ? getExchangeOptions(state, seriesId, selectedMaterial) : []),
    [selectedMaterial, seriesId, state],
  );

  const option = options[selectedOption];
  const isDowngradeOption =
    option?.targetStyleIds.length > 1 && option.targetStyleIds.every((styleId) => getStyleById(state, styleId).rarity === "basic");

  function handleExchange() {
    if (!option) {
      setMessage("当前没有可用兑换组合。");
      return;
    }
    setConfirmDialogOpen(true);
  }

  function confirmExchange() {
    const option = options[selectedOption];
    if (!option) {
      setMessage("当前没有可用兑换组合。");
      setConfirmDialogOpen(false);
      return;
    }
    try {
      exchange(selectedMaterial, option.targetStyleIds);
      setMessage("");
      setConfirmDialogOpen(false);
      setSuccessDialogOpen(true);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "兑换失败");
      setConfirmDialogOpen(false);
    }
  }

  if (materials.length === 0) {
    return (
      <EmptyState
        action={<Button onClick={() => navigate({ name: "cabinet", seriesId })}>返回收藏柜</Button>}
        description="需要有暂存商品，且满足开盒次数和库存条件，才能兑换。"
        title={`${series.name} 暂无可兑换材料`}
      />
    );
  }

  return (
    <div className="page">
      <section>
        <p className="eyebrow">Exchange</p>
        <h1>{series.name} 心愿池兑换</h1>
        <p>兑换只在同系列内进行。次数给资格，暂存商品作为成本，隐藏款默认不参与普通兑换。</p>
      </section>
      <section className="split">
        <Card>
          <h2>选择兑换材料</h2>
          <div className="grid">
            {materials.map((item) => {
              const style = getStyleById(state, item.styleId);
              return (
                <label className="option-row" key={item.id}>
                  <input
                    checked={selectedMaterial === item.id}
                    name="material"
                    type="radio"
                    onChange={() => {
                      setSelectedMaterial(item.id);
                      setSelectedOption(0);
                      setConfirmDialogOpen(false);
                    }}
                  />
                  <strong>{style.name}</strong>
                  <RarityBadge rarity={style.rarity} />
                  <p>价值点数：{getRarityValue(style.rarity)}</p>
                </label>
              );
            })}
          </div>
        </Card>
        <Card>
          <h2>可兑换组合</h2>
          {material ? (
            <p>
              当前材料：{styleName(state, material.styleId)}，兑换后原商品会变为已兑换，不能再发货。
            </p>
          ) : null}
          {options.length === 0 ? (
            <EmptyState description="可能是库存不足、隐藏款或价值点数无法用满。" title="暂无可用心愿池" />
          ) : (
            <div className="grid">
              {options.map((option, index) => (
                <label className="option-row" key={`${option.label}-${option.targetStyleIds.join("-")}`}>
                  <input
                    checked={selectedOption === index}
                    name="exchange-option"
                    type="radio"
                    onChange={() => setSelectedOption(index)}
                  />
                  <strong>
                    {option.targetStyleIds.length > 1 &&
                    option.targetStyleIds.every((styleId) => getStyleById(state, styleId).rarity === "basic")
                      ? "选择基础款组合"
                      : option.label}
                  </strong>
                  <p>{option.targetStyleIds.map((styleId) => styleName(state, styleId)).join(" / ")}</p>
                </label>
              ))}
              <Button onClick={handleExchange}>确认兑换</Button>
            </div>
          )}
          {message ? <div className="message error">{message}</div> : null}
        </Card>
      </section>
      {confirmDialogOpen && option ? (
        <div aria-labelledby="exchange-confirm-title" aria-modal="true" className="modal-backdrop" role="dialog">
          <div className="modal-card exchange-confirm-modal">
            <p className="eyebrow">Exchange Confirm</p>
            <h2 id="exchange-confirm-title">确认兑换</h2>
            <p>兑换后原商品会变为已兑换，不能再发货。</p>
            <div className="stat">
              {isDowngradeOption ? "基础款组合" : "目标款式"}
              <strong>{option.targetStyleIds.map((styleId) => styleName(state, styleId)).join(" / ")}</strong>
            </div>
            <div className="card-actions">
              <Button variant="ghost" onClick={() => setConfirmDialogOpen(false)}>
                返回选择
              </Button>
              <Button onClick={confirmExchange}>确认兑换</Button>
            </div>
          </div>
        </div>
      ) : null}
      {successDialogOpen ? (
        <div aria-labelledby="exchange-success-title" aria-modal="true" className="modal-backdrop" role="dialog">
          <div className="modal-card exchange-success-modal">
            <p className="eyebrow">Exchange Complete</p>
            <h2 id="exchange-success-title">兑换成功</h2>
            <p>兑换成功，新商品已进入收藏柜；原商品不可发货。</p>
            <div className="card-actions">
              <Button onClick={() => navigate({ name: "cabinet", seriesId })}>查看收藏柜</Button>
              <Button variant="ghost" onClick={() => setSuccessDialogOpen(false)}>
                继续兑换
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
