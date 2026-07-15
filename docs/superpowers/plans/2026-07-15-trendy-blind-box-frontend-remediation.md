# 潮玩盲盒品牌店前端整改实施计划

> **供执行代理使用：** 必须使用 `subagent-driven-development`（推荐）或 `executing-plans` 子技能逐项执行。所有步骤使用复选框跟踪。

**目标：** 在保护现有潮玩盲盒业务闭环的前提下，将首页、系列详情、在线开盒、盲盒直购和移动端导航整改为多彩、清晰、适合作品集展示的潮玩品牌店体验。

**架构：** 业务层 `src/domain/*` 保持不变，页面继续通过现有 `Navigate` 和 `BlindBoxProvider` 工作。新增一个纯展示型产品图片组件和三张本地位图，页面结构通过轻量 JSX 调整完成，视觉系统统一收敛到 `src/styles.css`。

**技术栈：** React、TypeScript、Vite、Vitest、Testing Library、lucide-react、原生 CSS、本地 WebP/PNG 资源。

## 全局约束

- 保持品牌 `Trendy Blind Box` 和潮玩盲盒主题，不把产品改名为“限量发售商店”。
- 不修改路由类型、目标页面行为、mock 数据结构或 `src/domain/*` 业务规则。
- 不引入 shadcn/ui、其他 UI 框架、真实登录、支付、后端接口或远程图片。
- 只有现有 React、CSS 和 Lucide 无法满足已验证需求时才允许新增依赖；本计划不需要新增依赖。
- 本地图片必须展示原创潮玩或包装，提供 `alt`、固定宽高比和主题色回退。
- 普通操作目标至少 44px，高频移动端导航目标至少 48px。
- 支持 `prefers-reduced-motion`，移除持续漂移背景。
- 在 320、390、467、768、1024 和 1440px 宽度下不得出现横向溢出、重叠、文字裁切或底部导航遮挡。
- 必须保留并通过现有测试，不得删除测试来规避失败。
- 必须通过 `pnpm run test`、`pnpm run build` 和 `pnpm run build:pages`。

---

### 任务 1：锁定轮播与导航的行为契约

**文件：**
- 修改：`src/App.test.tsx:30`
- 修改：`src/pages/HomePage.tsx:72`

**接口：**
- 使用：现有 `App`、`Navigate`、`Route` 和首页轮播状态。
- 产出：5 秒轮播和可访问的暂停/播放控制。

- [ ] **步骤 1：先写失败测试**

把“每两秒自动切换”用例改为 5 秒，并新增暂停按钮测试：

```tsx
it("auto advances the home hero carousel every five seconds", () => {
  vi.useFakeTimers();
  try {
    render(<App />);
    const carouselTrack = screen.getByLabelText("首页销量前五轮播轨道");
    act(() => vi.advanceTimersByTime(4999));
    expect(carouselTrack).toHaveStyle({ transform: "translateX(0%)" });
    act(() => vi.advanceTimersByTime(1));
    expect(carouselTrack).toHaveStyle({ transform: "translateX(-100%)" });
  } finally {
    vi.useRealTimers();
  }
});

it("lets users pause and resume the home carousel", () => {
  vi.useFakeTimers();
  try {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "暂停轮播" }));
    act(() => vi.advanceTimersByTime(10000));
    expect(screen.getByText("1/5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "播放轮播" }));
    act(() => vi.advanceTimersByTime(5000));
    expect(screen.getByText("2/5")).toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});

```

- [ ] **步骤 2：运行测试并确认失败原因正确**

运行：

```bash
pnpm run test -- src/App.test.tsx
```

预期：5 秒断言和暂停轮播按钮测试失败；其他页面流程测试继续通过。

- [ ] **步骤 3：实现最小行为变更**

在 `HomePage.tsx` 中设置：

```tsx
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const heroCarouselIntervalMs = 5000;

<button
  aria-label={isCarouselPaused ? "播放轮播" : "暂停轮播"}
  type="button"
  onClick={() => setCarouselPaused((value) => !value)}
>
  {isCarouselPaused ? <Play size={18} /> : <Pause size={18} />}
</button>
```

在轮播容器补充 `onFocusCapture={() => setCarouselPaused(true)}`，保留鼠标悬停暂停。

- [ ] **步骤 4：验证轮播相关用例转绿**

运行：

```bash
pnpm run test -- src/App.test.tsx -t "carousel"
```

预期：5 秒切换、悬停暂停、按钮暂停和恢复用例通过。

- [ ] **步骤 5：提交轮播行为**

```bash
git add src/App.test.tsx src/pages/HomePage.tsx
git commit -m "feat: improve carousel controls"
```

### 任务 2：生成并整理核心系列原创图片

**文件：**
- 创建：`src/assets/cyber-street-launch.webp`
- 创建：`src/assets/cyber-street-lineup.webp`
- 创建：`src/assets/cyber-street-sealed.webp`

**接口：**
- 使用：`cyber-street` 的紫、青、粉、黄主题与原创机甲街区设定。
- 产出：三个可被 Vite 静态导入的本地位图资源。

- [ ] **步骤 1：使用 `imagegen` 生成横向发售主视觉**

提示词：

```text
Original collectible blind-box toy product photography, a lineup of four small vinyl street-mecha characters and one sealed blind-box package on a bright retail display, violet cyan hot pink and capsule yellow palette, clean warm-neutral studio background, crisp inspectable product details, youthful Asian collectible store styling, no logos, no text, no existing IP, wide landscape composition with clear negative space on the left for HTML copy, premium commercial lighting
```

输出比例：16:9。保存为 `src/assets/cyber-street-launch.webp`。

- [ ] **步骤 2：生成系列阵容图**

提示词：

```text
Original collectible vinyl toy lineup for a fictional neon supply district blind-box series, six distinct street-mecha characters arranged like a numbered collector catalog, front three-quarter views, violet cyan pink yellow accents, bright neutral background, product details fully visible, no logos, no text, no existing IP, horizontal product lineup photography
```

输出比例：4:3。保存为 `src/assets/cyber-street-lineup.webp`。

- [ ] **步骤 3：生成密封包装图**

提示词：

```text
Original sealed blind-box package for a fictional neon street-mecha collectible series, one premium box and a subtle capsule insert, violet cyan pink and yellow packaging graphics without words or logos, bright clean product photography, full package visible, transparent or simple light background, no existing IP, square composition
```

输出比例：1:1。保存为 `src/assets/cyber-street-sealed.webp`。

- [ ] **步骤 4：压缩并检查资产**

使用 `baoyu-compress-image` 或现有图片工具确保每张图片不超过 500KB；通过本地图片查看工具确认非空、无文字乱码、产品主体未被裁切。

- [ ] **步骤 5：提交资产**

```bash
git add src/assets/cyber-street-launch.webp src/assets/cyber-street-lineup.webp src/assets/cyber-street-sealed.webp
git commit -m "assets: add cyber street product artwork"
```

### 任务 3：增加稳定的产品图片组件

**文件：**
- 创建：`src/components/ProductArtwork.tsx`
- 创建：`src/components/ProductArtwork.test.tsx`
- 修改：`src/styles.css`

**接口：**
- 使用：`src: string`、`alt: string`、`fallback: string`、`className?: string`。
- 产出：`ProductArtwork` 纯展示组件，图片失败时显示主题回退层。

- [ ] **步骤 1：先写失败测试**

```tsx
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProductArtwork } from "./ProductArtwork";

describe("ProductArtwork", () => {
it("renders descriptive local product artwork with a stable fallback", () => {
  render(<ProductArtwork alt="霓虹补给街区密封盲盒包装" fallback="霓虹补给" src="/missing.webp" />);
  const image = screen.getByRole("img", { name: "霓虹补给街区密封盲盒包装" });
  fireEvent.error(image);
  expect(screen.getByText("霓虹补给")).toBeInTheDocument();
});
});
```

- [ ] **步骤 2：运行并确认组件不存在而失败**

运行：

```bash
pnpm run test -- src/components/ProductArtwork.test.tsx
```

预期：因 `ProductArtwork` 尚未定义或导入而失败。

- [ ] **步骤 3：实现组件**

```tsx
import { useState } from "react";

interface ProductArtworkProps {
  alt: string;
  className?: string;
  fallback: string;
  src: string;
}

export function ProductArtwork({ alt, className = "", fallback, src }: ProductArtworkProps) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`product-artwork ${failed ? "is-fallback" : ""} ${className}`.trim()}>
      {!failed ? <img alt={alt} src={src} onError={() => setFailed(true)} /> : null}
      <span aria-hidden={!failed}>{fallback}</span>
    </div>
  );
}
```

CSS 契约：`.product-artwork` 使用 `aspect-ratio`、`overflow: hidden` 和主题回退背景；`img` 使用 `width: 100%`、`height: 100%`、`object-fit: cover`。

- [ ] **步骤 4：运行测试与类型检查**

```bash
pnpm run test -- src/components/ProductArtwork.test.tsx
pnpm run build
```

预期：目标测试与构建通过。

- [ ] **步骤 5：提交组件**

```bash
git add src/components/ProductArtwork.tsx src/components/ProductArtwork.test.tsx src/styles.css
git commit -m "feat: add resilient product artwork"
```

### 任务 4：重构桌面与移动端导航

**文件：**
- 修改：`src/App.tsx`
- 修改：`src/App.test.tsx`
- 修改：`src/styles.css`

**接口：**
- 使用：现有 `navItems`、`Route`、`Navigate`。
- 产出：桌面导航 `.desktop-nav`、移动底部导航 `.mobile-nav`、顶部 `.admin-shortcut`。

- [ ] **步骤 1：扩展失败测试**

补充点击底部导航后进入订单中心，并验证运营入口不在底部导航中：

```tsx
it("exposes five consumer destinations in mobile navigation", () => {
  render(<App />);
  const mobileNav = screen.getByLabelText("移动端主导航");
  expect(within(mobileNav).getAllByRole("button")).toHaveLength(5);
  expect(within(mobileNav).queryByRole("button", { name: "运营控制台" })).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "运营控制台" })).toBeInTheDocument();
  fireEvent.click(within(mobileNav).getByRole("button", { name: "订单" }));
  expect(screen.getByRole("heading", { name: "订单中心" })).toBeInTheDocument();
});
```

- [ ] **步骤 2：运行测试确认移动导航尚不存在**

```bash
pnpm run test -- src/App.test.tsx -t "navigation"
```

预期：找不到“移动端主导航”而失败。

- [ ] **步骤 3：实现双导航结构**

保留桌面完整导航；移动端映射前五个消费者入口并使用短标签：

```tsx
const mobileNavItems = navItems.slice(0, 5).map((item) => ({
  ...item,
  label: item.route.name === "cabinet" ? "收藏柜" : item.route.name === "orders" ? "订单" : item.route.name === "rewards" ? "奖励" : item.label,
}));

<nav className="nav desktop-nav" aria-label="主导航">
  {navItems.map((item) => {
    const Icon = item.icon;
    return (
      <button
        className={`nav-button ${routeKey(route) === routeKey(item.route) ? "active" : ""}`.trim()}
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
<button className="admin-shortcut" aria-label="运营控制台" type="button" onClick={() => navigate({ name: "admin" })}>
  <Settings size={18} />
</button>
<nav className="mobile-nav" aria-label="移动端主导航">
  {mobileNavItems.map((item) => {
    const Icon = item.icon;
    return (
      <button
        className={`mobile-nav-button ${routeKey(route) === routeKey(item.route) ? "active" : ""}`.trim()}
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
```

CSS 在 `max-width: 680px` 显示 `.mobile-nav`、隐藏 `.desktop-nav`，并给 `.page-shell` 增加 `calc(76px + env(safe-area-inset-bottom))` 底部内边距。

- [ ] **步骤 4：验证导航用例和完整页面流程**

```bash
pnpm run test -- src/App.test.tsx
```

预期：导航与所有原有页面流程测试通过。

- [ ] **步骤 5：提交导航**

```bash
git add src/App.tsx src/App.test.tsx src/styles.css
git commit -m "feat: add mobile bottom navigation"
```

### 任务 5：整改首页为多彩潮玩品牌首屏

**文件：**
- 修改：`src/pages/HomePage.tsx`
- 修改：`src/App.test.tsx`
- 修改：`src/styles.css`
- 使用：`src/assets/cyber-street-launch.webp`

**接口：**
- 使用：现有首页系列数据、轮播数据、`navigate`。
- 产出：品牌优先首屏、紧凑商品信息行、三个差异化内容带。

- [ ] **步骤 1：先写首页信息层级测试**

```tsx
it("presents the featured blind-box series as the primary home signal", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1, name: "霓虹补给街区" })).toBeInTheDocument();
  expect(screen.getByRole("img", { name: "霓虹补给街区潮玩与盲盒包装陈列" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "立即体验开盒" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "浏览全部系列" })).toBeInTheDocument();
  expect(screen.getByText("单盒 ¥69")).toBeInTheDocument();
  expect(screen.getByText("8 个款式")).toBeInTheDocument();
});
```

- [ ] **步骤 2：运行并确认旧首页标题导致失败**

```bash
pnpm run test -- src/App.test.tsx -t "primary home signal"
```

预期：找不到新的主标题、图片、CTA 和商品信息而失败。

- [ ] **步骤 3：实现首页主视觉和内容收敛**

导入 `cyberStreetLaunch` 与 `ProductArtwork`，将首页 H1 改为系列名，把“潮玩盲盒玩法演示”作为辅助说明。保留轮播，但将其从首屏主要视觉降为“本周发售”内容带。

首页只保留：`.home-hero`、`.featured-release-band`、`.home-play-flow-section`、`.recommendation-band`。热卖取 3 项，新品取 3 项，推荐取 6 项；删除重复的 5/6/9 卡片大列表。

首屏商品信息使用：

```tsx
<div className="hero-commerce-row" aria-label="主推系列商品信息">
  <span>本周热卖</span>
  <strong>单盒 ¥{featuredSeries.price}</strong>
  <span>{featuredStyles.length} 个款式</span>
</div>
```

- [ ] **步骤 4：运行首页与完整应用测试**

```bash
pnpm run test -- src/App.test.tsx
```

预期：首页新层级、轮播和所有流程测试通过。

- [ ] **步骤 5：提交首页整改**

```bash
git add src/pages/HomePage.tsx src/App.test.tsx src/styles.css src/assets/cyber-street-launch.webp
git commit -m "feat: redesign the blind box home experience"
```

### 任务 6：整改系列详情、在线开盒与盲盒直购

**文件：**
- 修改：`src/pages/SeriesDetailPage.tsx`
- 修改：`src/pages/OpenBoxPage.tsx`
- 修改：`src/pages/SealedPurchasePage.tsx`
- 修改：`src/App.test.tsx`
- 修改：`src/styles.css`
- 使用：`src/assets/cyber-street-lineup.webp`
- 使用：`src/assets/cyber-street-sealed.webp`

**接口：**
- 使用：现有 `getSeriesById`、库存、收藏进度、`openOnline`、`buySealed`。
- 产出：产品阵容详情、密封包装舞台和紧凑购买摘要；业务调用不变。

- [ ] **步骤 1：先写关键图片与操作测试**

```tsx
it("shows product-specific artwork on the cyber street commerce pages", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
  fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);
  expect(screen.getByRole("img", { name: "霓虹补给街区系列潮玩阵容" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "在线开盒" }));
  expect(screen.getByRole("img", { name: "霓虹补给街区密封盲盒包装" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "模拟付款并开盒" })).toBeInTheDocument();
});
```

- [ ] **步骤 2：运行并确认新图片断言失败**

```bash
pnpm run test -- src/App.test.tsx -t "product-specific artwork"
```

预期：系列阵容图和密封包装图尚未渲染而失败。

- [ ] **步骤 3：替换三个页面的展示结构**

`SeriesDetailPage` 使用 `ProductArtwork` 渲染阵容图，商品统计集中到 `.series-commerce-panel`；款式卡增加可见编号 `No. 01` 至 `No. 08`。

`OpenBoxPage` 在 `.open-stage` 中加入密封包装图，并把 `QuantityInput` 与主 CTA 放入 `.open-purchase-console`；概率和规则仍保持在操作区之后。

`SealedPurchasePage` 使用同一密封包装图，但 `object-fit: contain`，购买区继续只调用：

```tsx
buySealed(seriesId, safeQuantity);
```

不得改变结果弹窗、订单创建、收藏入库或错误处理。

- [ ] **步骤 4：运行完整测试与构建**

```bash
pnpm run test
pnpm run build
```

预期：34 个及新增测试全部通过，生产构建成功。

- [ ] **步骤 5：提交关键页面整改**

```bash
git add src/pages/SeriesDetailPage.tsx src/pages/OpenBoxPage.tsx src/pages/SealedPurchasePage.tsx src/App.test.tsx src/styles.css src/assets/cyber-street-lineup.webp src/assets/cyber-street-sealed.webp
git commit -m "feat: refine blind box commerce pages"
```

### 任务 7：收敛全局样式和次要产品页面

**文件：**
- 修改：`src/styles.css`

**接口：**
- 使用：现有页面类名、`Card`、`Button`、`Badge`、`ProgressBar`。
- 产出：统一的多彩明亮视觉令牌、克制的卡片层级和响应式规则。

- [ ] **步骤 1：记录样式基线**

运行：

```bash
rg -n "border: 2px solid|box-shadow:|linear-gradient|radial-gradient|animation:" src/styles.css
```

保存计数到实施记录，目标不是清零，而是确认粗边框、硬阴影和装饰渐变集中在主视觉与关键状态。

- [ ] **步骤 2：更新全局令牌与基础组件样式**

在 `:root` 保留 `--ink`、`--cyan`、`--pink`、`--yellow`、`--violet`，新增浅色区块令牌：

```css
--surface-cyan: #e8faff;
--surface-pink: #fff0f7;
--surface-yellow: #fff8d8;
--surface-violet: #f2efff;
--shadow-soft: 0 14px 36px rgba(23, 21, 31, 0.1);
```

普通 `.card` 使用 1px 边框和柔和阴影；`.hero-panel`、主要 CTA、选中状态可继续使用 2px 描边与偏移阴影。移除 `body` 的 `background-drift` 动画。

- [ ] **步骤 3：完善响应式与减少动态效果**

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

@media (max-width: 680px) {
  .page-shell {
    padding-bottom: calc(84px + env(safe-area-inset-bottom));
  }
}
```

确保按钮最小高度为 44px，底部导航为 48px 以上；订单、收藏柜和弹窗在 320px 下单列且无横向溢出。

- [ ] **步骤 4：运行测试和构建**

```bash
pnpm run test
pnpm run build
```

预期：测试与生产构建通过，无 TypeScript 错误。

- [ ] **步骤 5：提交样式收敛**

```bash
git add src/styles.css
git commit -m "style: unify the collectible store interface"
```

### 任务 8：完成浏览器验收、构建和文档记录

**文件：**
- 创建：`docs/full-flow-check-2026-07-15.md`
- 验证：全部已修改文件

**接口：**
- 使用：本地 Vite 服务和真实浏览器。
- 产出：桌面/移动端验收记录、最终测试和构建证据。

- [ ] **步骤 1：运行完整自动化验证**

```bash
pnpm run test
pnpm run build
pnpm run build:pages
```

预期：全部命令退出码为 0；测试数量不低于当前 34 个。

- [ ] **步骤 2：启动本地服务并检查控制台**

```bash
pnpm run dev
```

在 `http://127.0.0.1:5173/` 检查控制台无应用错误、资源 404 或图片解码错误。

- [ ] **步骤 3：执行桌面浏览器验收**

在 1440×900 和 1024×768 检查：首页、系列详情、在线开盒、盲盒直购、收藏柜、订单中心和开盒结果弹窗。

必须验证：主视觉非空且完整取景；价格与 CTA 易扫描；轮播暂停/播放可用；页面无横向溢出；图片替代文本存在；弹窗可关闭和滚动。

- [ ] **步骤 4：执行移动端浏览器验收**

在 320×700、390×844 和 467×698 检查同一流程。

必须验证：底部导航未遮挡内容；顶部不再出现 2×3 导航矩阵；所有按钮文字完整；主要 CTA 在合理滚动范围内；订单卡、收藏卡和弹窗无横向溢出。

- [ ] **步骤 5：记录结果并提交**

在 `docs/full-flow-check-2026-07-15.md` 记录命令、测试数量、构建结果、视口、已检查流程和剩余风险。

```bash
git add docs/full-flow-check-2026-07-15.md
git commit -m "docs: record frontend remediation verification"
```

## 计划自查结果

- 规格覆盖：首页、系列详情、在线开盒、盲盒直购、移动端导航、次要工具页、视觉资产、动效、可访问性和三类最终构建。
- 类型一致：继续使用现有 `Route`、`Navigate`、`Button`、`Card` 和 domain API；新增接口仅为 `ProductArtworkProps`。
- 业务边界明确：所有购买、开盒、库存、收藏、兑换、发货、订单和奖励逻辑保持不变。
- 依赖边界明确：不新增 npm 依赖；图片生成和压缩只用于创建静态资源。
- 没有占位步骤；每项行为变更都有先失败、后实现、再验证的测试循环。
