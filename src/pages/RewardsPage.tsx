import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { useBlindBox } from "../domain/store";
import { getCompletionProgress } from "../domain/rules";

export function RewardsPage({ navigate }: { navigate: Navigate }) {
  const { state, claimReward } = useBlindBox();

  return (
    <div className="page">
      <section>
        <p className="eyebrow">Completion Rewards</p>
        <h1>集齐奖励</h1>
        <p>奖励以实体礼盒、编号卡、证书等形式呈现，按系列独立计算。</p>
      </section>
      <section className="grid grid-2">
        {state.series.map((series) => {
          const progress = getCompletionProgress(state, series.id);
          const claimed = state.rewardClaims.some((claim) => claim.seriesId === series.id);
          return (
            <Card key={series.id}>
              <h2>{series.name}</h2>
              <p>{series.rewardName}</p>
              <ProgressBar detail={`${progress.ownedStyles}/${progress.totalStyles}`} label="有效收藏" value={progress.percent} />
              <p>
                {progress.complete
                  ? "已达成集齐条件，可以领取实体奖励。"
                  : `还差 ${progress.totalStyles - progress.ownedStyles} 个有效款式。`}
              </p>
              <div className="card-actions">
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
    </div>
  );
}
