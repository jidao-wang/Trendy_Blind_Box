import { useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { useBlindBox } from "../domain/store";
import { getCompletionProgress } from "../domain/rules";
import type { BlindBoxSeries } from "../domain/types";

export function RewardsPage({ navigate }: { navigate: Navigate }) {
  const { state, claimReward } = useBlindBox();
  const [previewSeries, setPreviewSeries] = useState<BlindBoxSeries | null>(null);

  return (
    <div className="page">
      <section className="rewards-hero">
        <h1>收集领奖</h1>
        <p className="eyebrow">Completion Rewards</p>
        <p>每个盲盒系列独立计算收集进度。完成该系列常规款收集后，可领取对应实体奖励，例如限定礼盒、编号收藏卡、实体证书或主题徽章。</p>
      </section>
      <section className="grid grid-2">
        {state.series.map((series) => {
          const progress = getCompletionProgress(state, series.id);
          const claimed = state.rewardClaims.some((claim) => claim.seriesId === series.id);
          return (
            <Card key={series.id}>
              <h2>{series.name}</h2>
              <p>{series.rewardName}</p>
              <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="收藏进度" value={progress.percent} />
              <div className="card-actions reward-card-actions">
                <Button variant="ghost" onClick={() => setPreviewSeries(series)}>
                  奖励预览
                </Button>
                <Button
                  disabled={!progress.complete || claimed}
                  onClick={() => {
                    claimReward(series.id);
                  }}
                >
                  {claimed ? "已领取" : "领取奖励"}
                </Button>
                <Button variant="secondary" onClick={() => navigate({ name: "cabinet", seriesId: series.id })}>
                  查看收藏柜
                </Button>
              </div>
            </Card>
          );
        })}
      </section>
      {previewSeries ? (
        <div aria-labelledby="reward-preview-title" aria-modal="true" className="modal-backdrop" role="dialog">
          <div className="modal-card reward-preview-modal">
            <p className="eyebrow">Reward Preview</p>
            <h2 id="reward-preview-title">奖励预览</h2>
            <div className="reward-preview-art" style={{ background: previewSeries.image }}>
              {previewSeries.name.slice(0, 2)}
            </div>
            <h3>{previewSeries.rewardName}</h3>
            <p>
              集齐 {previewSeries.name} 的常规款式后，可领取该系列限定实体奖励。奖励会进入发货/订单流程，适合做整套收藏证明和礼盒展示。
            </p>
            <div className="stat-row reward-preview-stats">
              <div className="stat">
                奖励类型<strong>实体礼盒</strong>
              </div>
              <div className="stat">
                附加内容<strong>编号卡</strong>
              </div>
              <div className="stat">
                归属系列<strong>{previewSeries.name}</strong>
              </div>
            </div>
            <div className="card-actions">
              <Button onClick={() => navigate({ name: "cabinet", seriesId: previewSeries.id })}>查看收藏柜</Button>
              <Button variant="ghost" onClick={() => setPreviewSeries(null)}>
                关闭
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
