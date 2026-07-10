import { Archive, ClipboardList, Gift, Grid3X3, Home, PackageOpen, Truck } from "lucide-react";
import { BlindBoxProvider } from "./domain/store";
import { CabinetPage } from "./pages/CabinetPage";
import { ExchangePage } from "./pages/ExchangePage";
import { HomePage } from "./pages/HomePage";
import { OpenBoxPage } from "./pages/OpenBoxPage";
import { OrdersPage } from "./pages/OrdersPage";
import { RewardsPage } from "./pages/RewardsPage";
import { SeriesDetailPage } from "./pages/SeriesDetailPage";
import { SeriesPage } from "./pages/SeriesPage";
import { ShippingPage } from "./pages/ShippingPage";
import { useState } from "react";

export type Route =
  | { name: "home" }
  | { name: "series" }
  | { name: "seriesDetail"; seriesId: string }
  | { name: "openBox"; seriesId: string }
  | { name: "cabinet"; seriesId?: string }
  | { name: "exchange"; seriesId: string; collectionId?: string }
  | { name: "shipping" }
  | { name: "orders" }
  | { name: "rewards" };

export type Navigate = (route: Route) => void;

const navItems: Array<{ label: string; route: Route; icon: typeof Home }> = [
  { label: "首页", route: { name: "home" }, icon: Home },
  { label: "全部系列", route: { name: "series" }, icon: Grid3X3 },
  { label: "线上开盒", route: { name: "series" }, icon: PackageOpen },
  { label: "我的收藏柜", route: { name: "cabinet" }, icon: Archive },
  { label: "发货清单", route: { name: "shipping" }, icon: Truck },
  { label: "订单中心", route: { name: "orders" }, icon: ClipboardList },
  { label: "集齐奖励", route: { name: "rewards" }, icon: Gift },
];

function routeKey(route: Route) {
  return route.name;
}

function CurrentPage({ route, navigate }: { route: Route; navigate: Navigate }) {
  switch (route.name) {
    case "series":
      return <SeriesPage navigate={navigate} />;
    case "seriesDetail":
      return <SeriesDetailPage navigate={navigate} seriesId={route.seriesId} />;
    case "openBox":
      return <OpenBoxPage navigate={navigate} seriesId={route.seriesId} />;
    case "cabinet":
      return <CabinetPage navigate={navigate} seriesId={route.seriesId} />;
    case "exchange":
      return <ExchangePage collectionId={route.collectionId} navigate={navigate} seriesId={route.seriesId} />;
    case "shipping":
      return <ShippingPage navigate={navigate} />;
    case "orders":
      return <OrdersPage navigate={navigate} />;
    case "rewards":
      return <RewardsPage navigate={navigate} />;
    default:
      return <HomePage navigate={navigate} />;
  }
}

export function App() {
  const [route, setRoute] = useState<Route>({ name: "home" });

  return (
    <BlindBoxProvider>
      <div className="app-shell">
        <header className="topbar">
          <button className="brand" type="button" onClick={() => setRoute({ name: "home" })}>
            <span className="brand-mark">TB</span>
            <span>Trendy Blind Box</span>
          </button>
          <nav className="nav" aria-label="主导航">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  className={`nav-button ${routeKey(route) === routeKey(item.route) ? "active" : ""}`.trim()}
                  key={item.label}
                  type="button"
                  onClick={() => setRoute(item.route)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </header>
        <main className="page-shell">
          <CurrentPage navigate={setRoute} route={route} />
        </main>
      </div>
    </BlindBoxProvider>
  );
}
