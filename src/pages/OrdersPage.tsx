import { useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { EmptyState } from "../components/EmptyState";
import { useBlindBox } from "../domain/store";
import { getSeriesById, getStyleById } from "../domain/rules";
import type { Order, OrderItem } from "../domain/types";

const modeLabels = {
  sealed: "盲盒直购",
  online: "线上开盒",
  shipping: "发货订单",
};

type CommerceOrder = Order & { mode: "sealed" | "online" | "shipping" };
type OrderFilter = "all" | "sealed" | "online" | "shipping" | "pending" | "shipped" | "arrived";

const orderFilters: Array<{ key: OrderFilter; label: string }> = [
  { key: "all", label: "全部订单" },
  { key: "sealed", label: "盲盒直购" },
  { key: "online", label: "在线开盒" },
  { key: "shipping", label: "发货订单" },
  { key: "pending", label: "待发货" },
  { key: "shipped", label: "已发货" },
  { key: "arrived", label: "已到货" },
];

function isCommerceOrder(order: Order): order is CommerceOrder {
  return order.mode === "sealed" || order.mode === "online" || order.mode === "shipping";
}

function matchesFilter(order: CommerceOrder, filter: OrderFilter) {
  if (filter === "all") {
    return true;
  }
  if (filter === "sealed" || filter === "online" || filter === "shipping") {
    return order.mode === filter;
  }
  if (filter === "pending") {
    return order.status.includes("待发货");
  }
  if (filter === "shipped") {
    return order.status.includes("已发货") || order.status.includes("已提交发货");
  }
  return order.status.includes("已到货");
}

function groupOrderItems(items: OrderItem[]) {
  const groups = new Map<string, OrderItem>();

  items.forEach((item) => {
    const key = [item.seriesId, item.styleId ?? "sealed", item.rarity ?? "unknown"].join(":");
    const existing = groups.get(key);
    if (existing) {
      groups.set(key, { ...existing, quantity: existing.quantity + item.quantity });
    } else {
      groups.set(key, { ...item });
    }
  });

  return Array.from(groups.values());
}

function getOrderDescription(order: CommerceOrder) {
  if (order.mode === "sealed") {
    return "款式保持未知，后续按物流状态更新。";
  }
  if (order.mode === "online") {
    return "线上开盒已揭晓，结果已进入对应系列收藏柜。";
  }
  return "来自收藏柜申请发货的已开盒商品。";
}

function getOrderSteps(order: CommerceOrder) {
  if (order.mode === "online") {
    return ["已付款", "已开盒", "已入柜"];
  }
  return ["待发货", "已发货", "已到货"];
}

function isStepActive(order: CommerceOrder, step: string) {
  if (order.mode === "online") {
    return true;
  }
  if (step === "待发货") {
    return order.status.includes("待发货") || order.status.includes("已发货") || order.status.includes("已到货");
  }
  return order.status.includes(step);
}

function formatOrderDate(value: string) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function getTotalQuantity(items: OrderItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function OrdersPage({ navigate }: { navigate: Navigate }) {
  const { state } = useBlindBox();
  const [filter, setFilter] = useState<OrderFilter>("all");
  const commerceOrders = state.orders.filter(isCommerceOrder);
  const visibleOrders = commerceOrders
    .filter((order) => matchesFilter(order, filter))
    .slice()
    .reverse();

  return (
    <div className="page">
      <section>
        <h1>订单中心</h1>
        <p className="eyebrow">Orders</p>
        <p>按时间记录盲盒直购、在线开盒和发货订单，可按订单类型或状态快速查看。</p>
      </section>
      {commerceOrders.length === 0 ? (
        <EmptyState
          action={<Button onClick={() => navigate({ name: "series" })}>去选择系列</Button>}
          description="完成盲盒直购或在线开盒后会生成模拟订单。"
          title="暂无订单"
        />
      ) : (
        <>
          <div aria-label="订单筛选" className="tabs orders-filter-tabs">
            {orderFilters.map((item) => (
              <Button
                key={item.key}
                variant={filter === item.key ? "primary" : "ghost"}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
              </Button>
            ))}
          </div>
          {visibleOrders.length === 0 ? (
            <EmptyState description="可以切换到全部订单，或先完成对应流程后再查看。" title="当前筛选下暂无订单" />
          ) : (
            <section className="orders-list">
              {visibleOrders.map((order) => (
                <Card className="order-card" key={order.id}>
                  <div className="toolbar order-toolbar">
                    <span className="badge order-mode-badge">{modeLabels[order.mode]}</span>
                    <strong>{order.title}</strong>
                    <span className="badge order-status-badge">{order.status}</span>
                  </div>
                  <p className="order-description">{getOrderDescription(order)}</p>
                  <div className="order-meta-row">
                    <span>订单号：{order.id}</span>
                    <span>交易时间：{formatOrderDate(order.createdAt)}</span>
                    <span>共 {getTotalQuantity(order.items)} 件</span>
                  </div>
                  <div className="order-status-steps" aria-label="订单状态进度">
                    {getOrderSteps(order).map((step) => (
                      <span className={isStepActive(order, step) ? "active" : ""} key={step}>
                        {step}
                      </span>
                    ))}
                  </div>
                  <div className="order-items-grid">
                    {groupOrderItems(order.items).map((item) => {
                      const series = getSeriesById(state, item.seriesId);
                      const style = item.styleId ? getStyleById(state, item.styleId) : null;
                      return (
                        <div className="item-mini order-item-card" key={item.id}>
                          <div className="item-row">
                            <div className="style-token">{style ? style.image : "BOX"}</div>
                            <div>
                              <h3>{series.name}</h3>
                              <p>{style ? style.name : "未拆封盲盒，款式未知"}</p>
                              <p>数量：{item.quantity}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
