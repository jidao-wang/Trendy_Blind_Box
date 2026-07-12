import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { useBlindBox } from "../domain/store";

export function AdminConsolePage({ navigate }: { navigate: Navigate }) {
  const { state } = useBlindBox();
  const onlineInventory = state.inventory.filter((item) => item.channel === "online" && item.status === "available").length;
  const sealedInventory = state.inventory.filter((item) => item.channel === "sealed" && item.status === "available").length;
  const collectionCount = state.collections.length;

  return (
    <div className="page page-admin-console">
      <section className="section-band admin-console-hero">
        <p className="eyebrow">Operator Demo</p>
        <h1>运营控制台</h1>
        <p>后台会在下一阶段扩展为系列、库存、订单与奖励配置。</p>
      </section>

      <section className="grid grid-4 admin-metrics">
        <Card>
          <p className="eyebrow">Series</p>
          <h2>{state.series.length}</h2>
          <p>主题系列</p>
        </Card>
        <Card>
          <p className="eyebrow">Online</p>
          <h2>{onlineInventory}</h2>
          <p>线上开盒池</p>
        </Card>
        <Card>
          <p className="eyebrow">Sealed</p>
          <h2>{sealedInventory}</h2>
          <p>直购库存</p>
        </Card>
        <Card>
          <p className="eyebrow">Cabinet</p>
          <h2>{collectionCount}</h2>
          <p>收藏柜记录</p>
        </Card>
      </section>

      <section className="grid grid-2">
        <Card className="admin-module-card">
          <h2>下一阶段后台模块</h2>
          <div className="admin-module-list">
            <span>系列管理</span>
            <span>库存管理</span>
            <span>订单模拟</span>
            <span>奖励配置</span>
          </div>
        </Card>
        <Card className="admin-module-card">
          <h2>演示边界</h2>
          <p>控制台用于作品集展示运营思路，不接真实支付、物流和用户权限。</p>
          <div className="card-actions">
            <Button onClick={() => navigate({ name: "home" })}>返回首页</Button>
            <Button variant="secondary" onClick={() => navigate({ name: "series" })}>
              查看系列
            </Button>
          </div>
        </Card>
      </section>
    </div>
  );
}
