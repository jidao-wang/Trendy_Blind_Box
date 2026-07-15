import { Archive, ClipboardList, Gift, Grid3X3, Home, Settings } from "lucide-react";
import { BlindBoxProvider } from "./domain/store";
import { AdminConsolePage } from "./pages/AdminConsolePage";
import { CabinetPage } from "./pages/CabinetPage";
import { ExchangePage } from "./pages/ExchangePage";
import { HomePage } from "./pages/HomePage";
import { OpenBoxPage } from "./pages/OpenBoxPage";
import { OrdersPage } from "./pages/OrdersPage";
import { RewardsPage } from "./pages/RewardsPage";
import { SeriesDetailPage } from "./pages/SeriesDetailPage";
import { SeriesPage } from "./pages/SeriesPage";
import { SealedPurchasePage } from "./pages/SealedPurchasePage";
import { useState } from "react";

export type Route =
  | { name: "home" }
  | { name: "series" }
  | { name: "seriesDetail"; seriesId: string }
  | { name: "sealedPurchase"; seriesId: string }
  | { name: "openBox"; seriesId: string }
  | { name: "cabinet"; seriesId?: string }
  | { name: "exchange"; seriesId: string; collectionId?: string }
  | { name: "orders" }
  | { name: "rewards" }
  | { name: "admin" };

export type Navigate = (route: Route) => void;

const navItems: Array<{ label: string; route: Route; icon: typeof Home }> = [
  { label: "首页", route: { name: "home" }, icon: Home },
  { label: "盲盒系列", route: { name: "series" }, icon: Grid3X3 },
  { label: "我的收藏柜", route: { name: "cabinet" }, icon: Archive },
  { label: "订单中心", route: { name: "orders" }, icon: ClipboardList },
  { label: "集齐奖励", route: { name: "rewards" }, icon: Gift },
  { label: "运营控制台", route: { name: "admin" }, icon: Settings },
];

const consumerNavItems = navItems.filter((item) => item.route.name !== "admin");

const mobileNavItems = consumerNavItems.map((item) => ({
  ...item,
  label:
    item.route.name === "series"
      ? "系列"
      : item.route.name === "cabinet"
        ? "收藏柜"
        : item.route.name === "orders"
          ? "订单"
          : item.route.name === "rewards"
            ? "奖励"
            : item.label,
}));

function routeKey(route: Route) {
  return route.name;
}

function isNavRouteActive(currentRoute: Route, navRoute: Route) {
  if (navRoute.name === "series") {
    return ["series", "seriesDetail", "openBox", "sealedPurchase"].includes(currentRoute.name);
  }
  return routeKey(currentRoute) === routeKey(navRoute);
}

function CurrentPage({ route, navigate }: { route: Route; navigate: Navigate }) {
  switch (route.name) {
    case "series":
      return <SeriesPage navigate={navigate} />;
    case "seriesDetail":
      return <SeriesDetailPage navigate={navigate} seriesId={route.seriesId} />;
    case "sealedPurchase":
      return <SealedPurchasePage navigate={navigate} seriesId={route.seriesId} />;
    case "openBox":
      return <OpenBoxPage navigate={navigate} seriesId={route.seriesId} />;
    case "cabinet":
      return <CabinetPage navigate={navigate} seriesId={route.seriesId} />;
    case "exchange":
      return <ExchangePage collectionId={route.collectionId} navigate={navigate} seriesId={route.seriesId} />;
    case "orders":
      return <OrdersPage navigate={navigate} />;
    case "rewards":
      return <RewardsPage navigate={navigate} />;
    case "admin":
      return <AdminConsolePage navigate={navigate} />;
    default:
      return <HomePage navigate={navigate} />;
  }
}

export function App() {
  const [route, setRoute] = useState<Route>({ name: "home" });
  const navigate: Navigate = (nextRoute) => {
    setRoute(nextRoute);
    const scrollToIsUnavailableInTest =
      typeof navigator !== "undefined" && navigator.userAgent.includes("jsdom") && !("mock" in window.scrollTo);
    if (scrollToIsUnavailableInTest) {
      return;
    }
    try {
      window.scrollTo({ top: 0, behavior: "auto" });
    } catch {
      // jsdom does not implement scrollTo during tests.
    }
  };

  return (
    <BlindBoxProvider>
      <div className="app-shell">
        <header className="topbar">
          <button className="brand" type="button" onClick={() => navigate({ name: "home" })}>
            <span className="brand-mark">TB</span>
            <span>Trendy Blind Box</span>
          </button>
          <div className="demo-session" aria-label="当前演示状态">
            <span>作品集演示模式</span>
            <strong>演示账号：ACG 玩家 001</strong>
          </div>
          <nav className="nav desktop-nav" aria-label="主导航">
            {consumerNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  aria-current={isNavRouteActive(route, item.route) ? "page" : undefined}
                  className={`nav-button ${isNavRouteActive(route, item.route) ? "active" : ""}`.trim()}
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.route)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
          <button
            aria-label="运营控制台"
            className={`admin-shortcut ${route.name === "admin" ? "active" : ""}`.trim()}
            title="运营控制台"
            type="button"
            onClick={() => navigate({ name: "admin" })}
          >
            <Settings size={18} />
          </button>
        </header>
        <main className="page-shell">
          <CurrentPage navigate={navigate} route={route} />
        </main>
        <nav className="mobile-nav" aria-label="移动端主导航">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                aria-current={isNavRouteActive(route, item.route) ? "page" : undefined}
                className={`mobile-nav-button ${isNavRouteActive(route, item.route) ? "active" : ""}`.trim()}
                key={item.label}
                type="button"
                onClick={() => navigate(item.route)}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </BlindBoxProvider>
  );
}
