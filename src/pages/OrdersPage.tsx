import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { useBlindBox } from "../domain/store";
import { getSeriesById, getStyleById } from "../domain/rules";

const modeLabels = {
  sealed: "未拆封购买",
  online: "线上开盒",
  exchange: "心愿池兑换",
  shipping: "合并发货",
  reward: "集齐奖励",
};

export function OrdersPage({ navigate }: { navigate: Navigate }) {
  const { state } = useBlindBox();

  return (
    <div className="page">
      <section>
        <p className="eyebrow">Orders</p>
        <h1>订单中心</h1>
        <p>记录直接购买、线上开盒、兑换、发货和奖励领取。原型中所有付款与物流均为模拟。</p>
      </section>
      {state.orders.length === 0 ? (
        <EmptyState
          action={<Button onClick={() => navigate({ name: "series" })}>去选择系列</Button>}
          description="完成未拆封购买或线上开盒后会生成模拟订单。"
          title="暂无订单"
        />
      ) : (
        <section className="grid">
          {state.orders
            .slice()
            .reverse()
            .map((order) => (
              <Card key={order.id}>
                <div className="toolbar">
                  <span className="badge status-shipping">{modeLabels[order.mode]}</span>
                  <strong>{order.title}</strong>
                  <span className="muted">{order.status}</span>
                </div>
                <div className="grid grid-3">
                  {order.items.map((item) => {
                    const series = getSeriesById(state, item.seriesId);
                    const style = item.styleId ? getStyleById(state, item.styleId) : null;
                    return (
                      <div className="card" key={item.id}>
                        <h3>{series.name}</h3>
                        <p>{style ? style.name : "未拆封盲盒，款式未知"}</p>
                        <p>数量：{item.quantity}</p>
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
        </section>
      )}
    </div>
  );
}
