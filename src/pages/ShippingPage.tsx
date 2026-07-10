import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { RarityBadge, StatusBadge } from "../components/Badge";
import { useBlindBox } from "../domain/store";
import { getSeriesById, getStyleById } from "../domain/rules";

export function ShippingPage({ navigate }: { navigate: Navigate }) {
  const { state, submitShipping } = useBlindBox();
  const openedItems = state.collections.filter((item) => item.status === "shipping");
  const sealedOrders = state.orders.filter((order) => order.mode === "sealed" && order.status === "待发货");

  function handleSubmitShipping() {
    if (openedItems.length > 0) {
      submitShipping();
    }
  }

  return (
    <div className="page">
      <section>
        <p className="eyebrow">Shipping</p>
        <h1>发货清单</h1>
        <p>这里统一管理未拆封盲盒和线上开盒商品，但未知盲盒不会展示具体款式。</p>
      </section>
      <section className="grid grid-2">
        <Card>
          <h2>未拆封盲盒订单</h2>
          {sealedOrders.length === 0 ? (
            <EmptyState description="直接购买后会出现在这里，并保持未知款式展示。" title="暂无未拆封待发货订单" />
          ) : (
            <div className="grid">
              {sealedOrders.map((order) => {
                const series = getSeriesById(state, order.items[0].seriesId);
                return (
                  <div className="card" key={order.id}>
                    <h3>{series.name}</h3>
                    <p>未拆封盲盒 x {order.items.length}</p>
                    <p>具体款式不会在网页展示。</p>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
        <Card>
          <h2>已开盒待发货</h2>
          {openedItems.length === 0 ? (
            <EmptyState description="在收藏柜中选择满意商品加入发货清单。" title="暂无已开盒待发货商品" />
          ) : (
            <div className="grid">
              {openedItems.map((item) => {
                const style = getStyleById(state, item.styleId);
                return (
                  <div className="card item-row" key={item.id}>
                    <div className="style-token">{style.image}</div>
                    <div>
                      <h3>{style.name}</h3>
                      <RarityBadge rarity={style.rarity} />
                      <StatusBadge status={item.status} />
                    </div>
                  </div>
                );
              })}
              <Button onClick={handleSubmitShipping}>模拟提交发货</Button>
            </div>
          )}
        </Card>
      </section>
      <Button variant="ghost" onClick={() => navigate({ name: "cabinet" })}>
        回收藏柜选择商品
      </Button>
    </div>
  );
}
