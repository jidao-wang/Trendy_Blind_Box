# Trendy Blind Box React Prototype Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 使用 Vite + React + TypeScript 构建一个 PC 与手机双端响应式的潮流盲盒售卖网页原型，跑通系列浏览、未拆封购买、线上开盒、收藏柜、兑换、发货清单、订单中心和集齐奖励流程。

**Architecture:** 应用采用纯前端原型架构：`mock data -> domain rules -> reducer store -> page components -> app routing`。业务规则写成可测试的 TypeScript 纯函数，React 组件只负责展示、交互和调用状态动作；第一版用 mock 数据与 localStorage，后续可替换成真实 API。

**Tech Stack:** Vite, React, TypeScript, CSS Modules or plain scoped CSS, Vitest, @testing-library/react, localStorage.

## Global Constraints

- PC + 手机双端响应式，不做两套代码。
- 不接入真实支付、真实登录、真实物流、真实后台。
- 使用默认用户和本地 mock 数据。
- 线上开盒、兑换、收藏进度、集齐奖励必须按盲盒系列独立计算。
- 直接购买未拆封盲盒不展示具体样式，不累计线上开盒次数，不解锁兑换权益。
- 线上开盒与直接购买单价一致，线上开盒结果进入对应系列收藏柜。
- 用户开盒数量可选择 `1` 到当前可开最大数量之间的任意整数。
- 心愿池只展示同系列、当前有库存、符合兑换规则的商品。
- 隐藏款默认不参与普通兑换。
- 第一版不做兑换余额，兑换时必须一次性用满被消耗商品的价值点数。
- 不做社区、排行榜、虚拟徽章。
- 当前环境使用 bundled Node: `C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe`。
- 当前环境使用 bundled pnpm: `C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd`。

---

## File Structure

- Create: `package.json` - npm scripts, dependencies, dev dependencies.
- Create: `index.html` - Vite HTML entry.
- Create: `vite.config.ts` - Vite React config.
- Create: `tsconfig.json`, `tsconfig.node.json` - TypeScript configs.
- Create: `src/main.tsx` - React root bootstrap.
- Create: `src/App.tsx` - app shell, route state, page composition.
- Create: `src/styles.css` - global responsive visual system.
- Create: `src/domain/types.ts` - core business types and enums.
- Create: `src/domain/mockData.ts` - blind box series, styles, inventory, default app state.
- Create: `src/domain/rules.ts` - pure business rules.
- Create: `src/domain/store.tsx` - reducer, context provider, app actions, localStorage persistence.
- Create: `src/components/` - shared UI components.
- Create: `src/pages/` - route-level pages.
- Create: `src/domain/rules.test.ts` - unit tests for domain rules.
- Create: `src/domain/store.test.tsx` - reducer/action tests.
- Create: `README.md` - run, test, scope notes.

---

### Task 1: Vite React TypeScript Scaffold

**Files:**
- Create: `package.json`
- Create: `index.html`
- Create: `vite.config.ts`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/styles.css`

**Interfaces:**
- Consumes: none.
- Produces:
  - `App(): JSX.Element`
  - `npm` scripts: `dev`, `build`, `test`, `preview`

- [ ] **Step 1: Verify toolchain**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' --version
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' --version
```

Expected: Node prints `v24.14.0` or newer; pnpm prints `11.7.0` or newer.

- [ ] **Step 2: Create package metadata**

Create `package.json` with scripts:

```json
{
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "tsc -b && vite build",
    "test": "vitest run",
    "preview": "vite preview --host 127.0.0.1"
  },
  "dependencies": {
    "@vitejs/plugin-react": "latest",
    "vite": "latest",
    "typescript": "latest",
    "react": "latest",
    "react-dom": "latest",
    "lucide-react": "latest"
  },
  "devDependencies": {
    "vitest": "latest",
    "@testing-library/react": "latest",
    "@testing-library/jest-dom": "latest",
    "jsdom": "latest"
  }
}
```

- [ ] **Step 3: Install dependencies**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' install
```

Expected: `node_modules` and `pnpm-lock.yaml` are created. If network is blocked, rerun the same command with escalation approval.

- [ ] **Step 4: Create Vite config and TS configs**

Create `vite.config.ts` with React plugin and Vitest jsdom environment.

Create `tsconfig.json` and `tsconfig.node.json` with strict TypeScript enabled, JSX set to `react-jsx`, and module resolution set to bundler.

- [ ] **Step 5: Create initial app shell**

Create `index.html`, `src/main.tsx`, `src/App.tsx`, and `src/styles.css`.

`App.tsx` should render:

- Sticky top navigation.
- Brand text `Trendy Blind Box`.
- Nav buttons for 首页、全部系列、线上开盒、我的收藏柜、发货清单、订单中心、集齐奖励.
- Placeholder main section: `潮流盲盒售卖原型`.

- [ ] **Step 6: Verify scaffold**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run build
```

Expected: TypeScript and Vite build succeed.

- [ ] **Step 7: Commit if Git is valid**

```powershell
git add package.json pnpm-lock.yaml index.html vite.config.ts tsconfig.json tsconfig.node.json src
git commit -m "feat: scaffold react blind box prototype"
```

If Git reports the directory is not a repository, continue without a commit and mention it in the handoff.

---

### Task 2: Domain Types, Mock Data, And Rule Tests

**Files:**
- Create: `src/domain/types.ts`
- Create: `src/domain/mockData.ts`
- Create: `src/domain/rules.ts`
- Create: `src/domain/rules.test.ts`

**Interfaces:**
- Consumes: none.
- Produces:
  - `type Rarity = "basic" | "advanced" | "rare" | "secret"`
  - `type CollectionStatus = "stored" | "shipping" | "shipped" | "exchanged"`
  - `series: BlindBoxSeries[]`
  - `itemStyles: ItemStyle[]`
  - `initialInventory: InventoryItem[]`
  - `createInitialState(): AppState`
  - `getSeriesById(state: AppState, seriesId: string): BlindBoxSeries`
  - `getStylesForSeries(state: AppState, seriesId: string): ItemStyle[]`
  - `getAvailableInventory(state: AppState, seriesId: string, channel: SalesChannel): InventoryItem[]`
  - `getMaxOpenQuantity(state: AppState, seriesId: string): number`
  - `drawInventoryItems(state: AppState, seriesId: string, channel: SalesChannel, quantity: number): InventoryItem[]`
  - `getRarityValue(rarity: Rarity): number`
  - `getExchangeOptions(state: AppState, seriesId: string, collectionId: string): ExchangeOption[]`
  - `getCompletionProgress(state: AppState, seriesId: string): CompletionProgress`

- [ ] **Step 1: Write failing domain tests**

Create `src/domain/rules.test.ts` with tests that assert:

```ts
expect(getMaxOpenQuantity(state, "cyber-street")).toBe(8);
expect(getRarityValue("basic")).toBe(1);
expect(getRarityValue("advanced")).toBe(2);
expect(getRarityValue("rare")).toBe(3);
expect(getRarityValue("secret")).toBe(0);
expect(getStylesForSeries(state, "cyber-street").length).toBeGreaterThanOrEqual(8);
expect(getExchangeOptions(state, "cyber-street", "col-advanced-1")[0].totalValue).toBe(2);
expect(getCompletionProgress(state, "cyber-street").totalStyles).toBeGreaterThan(0);
```

- [ ] **Step 2: Run tests and verify failure**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run test
```

Expected: tests fail because domain modules do not exist yet.

- [ ] **Step 3: Implement domain types**

Create strict TypeScript interfaces for:

- `BlindBoxSeries`
- `ItemStyle`
- `InventoryItem`
- `CollectionItem`
- `Order`
- `RewardClaim`
- `OpeningCounter`
- `AppState`
- `ExchangeOption`
- `CompletionProgress`

- [ ] **Step 4: Implement mock data**

Create two series:

- `cyber-street`, price `69`, opening limit `10`, per-order cap `8`.
- `sweet-beast`, price `59`, opening limit `6`, per-order cap `6`.

Each series must include at least:

- 4 basic styles.
- 2 advanced styles.
- 1 rare style.
- 1 secret style.
- Per-box inventory across `sealed` and `online` channels.
- Sample stored collection items for tests.

- [ ] **Step 5: Implement pure rules**

Implement rules exactly:

- `getMaxOpenQuantity` returns the minimum of remaining allowance, available online inventory, and per-order cap.
- `drawInventoryItems` deterministically sorts eligible inventory by ID before taking quantity.
- `getRarityValue("secret")` returns `0`.
- `getExchangeOptions` rejects secret, shipped, shipping, exchanged, cross-series, and missing collection items.
- `getCompletionProgress` counts unique non-secret style IDs in statuses `stored`, `shipping`, and `shipped`.

- [ ] **Step 6: Run tests and verify pass**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run test
```

Expected: all domain tests pass.

---

### Task 3: App Store And Actions

**Files:**
- Create: `src/domain/store.tsx`
- Create: `src/domain/store.test.tsx`
- Modify: `src/domain/types.ts`

**Interfaces:**
- Consumes: `createInitialState`, rule functions, and domain types.
- Produces:
  - `BlindBoxProvider({ children }: PropsWithChildren): JSX.Element`
  - `useBlindBox(): BlindBoxContextValue`
  - `buySealed(seriesId: string, quantity: number): void`
  - `openOnline(seriesId: string, quantity: number): OpenResult[]`
  - `addToShipping(collectionId: string): void`
  - `submitShipping(): void`
  - `exchange(collectionId: string, targetStyleIds: string[]): void`
  - `claimReward(seriesId: string): void`
  - `resetDemo(): void`

- [ ] **Step 1: Write failing store tests**

Create tests for:

- Sealed purchase creates an order with hidden style IDs.
- Online opening creates collection items and increments counters.
- Adding to shipping changes only stored items.
- Exchange marks original material as exchanged and creates replacement collection items.
- Reward claim is blocked until completion is achieved.

- [ ] **Step 2: Run tests and verify failure**

Run `pnpm run test`.

Expected: store tests fail because store is missing.

- [ ] **Step 3: Implement reducer and context**

Implement a reducer with action types:

- `BUY_SEALED`
- `OPEN_ONLINE`
- `ADD_TO_SHIPPING`
- `SUBMIT_SHIPPING`
- `EXCHANGE`
- `CLAIM_REWARD`
- `RESET_DEMO`

Persist state to localStorage key `trendy-blind-box-react-v1`.

- [ ] **Step 4: Run tests and verify pass**

Run `pnpm run test`.

Expected: domain and store tests pass.

---

### Task 4: Shared Components And Responsive Layout

**Files:**
- Create: `src/components/Button.tsx`
- Create: `src/components/Card.tsx`
- Create: `src/components/Badge.tsx`
- Create: `src/components/QuantityInput.tsx`
- Create: `src/components/ProgressBar.tsx`
- Create: `src/components/EmptyState.tsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: React props and domain display values.
- Produces reusable UI primitives used by pages.

- [ ] **Step 1: Implement components**

Components must support:

- Buttons with variants `primary`, `secondary`, `ghost`, `danger`.
- Badges for rarities and item statuses.
- Quantity input with min, max, value, and `onChange(number)`.
- Progress bar with label and percent.
- Empty state with title, description, optional action.

- [ ] **Step 2: Implement visual system**

In `src/styles.css`, define:

- Responsive layout widths.
- Mobile navigation wrapping.
- Stable card aspect ratios.
- No nested card styling.
- No text overlap at 360px mobile width.
- A balanced palette that is not one-note purple, beige, dark slate, or orange/brown.

- [ ] **Step 3: Verify build**

Run `pnpm run build`.

Expected: build succeeds.

---

### Task 5: Route Pages And Navigation

**Files:**
- Modify: `src/App.tsx`
- Create: `src/pages/HomePage.tsx`
- Create: `src/pages/SeriesPage.tsx`
- Create: `src/pages/SeriesDetailPage.tsx`
- Create: `src/pages/OpenBoxPage.tsx`
- Create: `src/pages/CabinetPage.tsx`
- Create: `src/pages/ExchangePage.tsx`
- Create: `src/pages/ShippingPage.tsx`
- Create: `src/pages/OrdersPage.tsx`
- Create: `src/pages/RewardsPage.tsx`

**Interfaces:**
- Consumes: `useBlindBox`, domain rules, shared components.
- Produces route names:
  - `home`
  - `series`
  - `seriesDetail`
  - `openBox`
  - `cabinet`
  - `exchange`
  - `shipping`
  - `orders`
  - `rewards`

- [ ] **Step 1: Implement lightweight route state**

Use React state for current route instead of adding React Router in first version.

Route state shape:

```ts
type Route =
  | { name: "home" }
  | { name: "series" }
  | { name: "seriesDetail"; seriesId: string }
  | { name: "openBox"; seriesId: string }
  | { name: "cabinet"; seriesId?: string }
  | { name: "exchange"; seriesId: string; collectionId?: string }
  | { name: "shipping" }
  | { name: "orders" }
  | { name: "rewards" };
```

- [ ] **Step 2: Implement pages**

Pages must include:

- Home: featured series, visible online opening rules, popular series, reward highlight.
- Series: all series cards with price, inventory status, collection progress.
- Series Detail: style gallery by rarity, probability disclosure, sealed purchase, online opening entry.
- Open Box: arbitrary quantity from `1` to max, simulated payment, one-by-one reveal, reveal all.
- Cabinet: grouped by series, per-series filters, add to shipping, exchange entry.
- Exchange: material selection, value points, in-stock wish pool, confirmation warning.
- Shipping: separate sealed unknown boxes and opened concrete items.
- Orders: sealed, online, exchange, shipping, reward records.
- Rewards: per-series completion progress and physical reward claim.

- [ ] **Step 3: Verify manual navigation**

Run `pnpm run dev`.

Expected: every nav item opens the correct page and can return to other pages without reload.

---

### Task 6: Complete Flows And Edge States

**Files:**
- Modify: `src/pages/*.tsx`
- Modify: `src/domain/store.tsx`
- Modify: `src/domain/store.test.tsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: completed pages and store actions.
- Produces complete user flows and visible edge states.

- [ ] **Step 1: Add flow tests**

Extend store tests to cover:

- Open 5 boxes, then collection count increases by 5.
- Exchange a basic stored item for a basic in-stock wish item.
- Advanced item can exchange for two basic items.
- Secret item cannot be exchanged.
- Shipping submission changes `shipping` items to `shipped`.

- [ ] **Step 2: Implement flow details**

Complete UI behavior:

- Invalid quantity shows an inline message.
- No online inventory shows a disabled open button.
- No remaining allowance shows a clear empty state.
- No exchangeable material disables exchange actions.
- Wish pool empty shows a clear message.
- Shipping list empty shows a clear message.
- Reward not claimable explains remaining progress.

- [ ] **Step 3: Run tests**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run test
```

Expected: all tests pass.

- [ ] **Step 4: Run build**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run build
```

Expected: TypeScript and Vite production build pass.

---

### Task 7: Polish, README, And Local Preview

**Files:**
- Create: `README.md`
- Modify: `src/styles.css`
- Modify: `src/App.tsx`
- Modify: page files as needed.

**Interfaces:**
- Consumes: completed app.
- Produces final reviewable prototype.

- [ ] **Step 1: Add README**

Create `README.md` with:

- Project description.
- Tech stack.
- Run commands using bundled pnpm.
- Test command.
- First-version scope.
- Known simulated parts: payment, login, logistics, backend.

- [ ] **Step 2: Accessibility and responsive pass**

Verify:

- Buttons have clear visible labels.
- Inputs have labels.
- Keyboard focus is visible.
- Text does not overlap at 360px width.
- PC layout does not stretch into unreadably wide lines.
- Online opening rules are visible on Home, Series Detail, and Open Box pages.

- [ ] **Step 3: Start dev server**

Run:

```powershell
& 'C:\Users\29553\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' run dev -- --port 5173
```

Expected: Vite serves the app at `http://127.0.0.1:5173/`.

- [ ] **Step 4: Final verification**

Manual path:

1. Browse all series.
2. Enter `cyber-street`.
3. Buy 2 sealed boxes.
4. Open 5 boxes online.
5. Reveal all results.
6. Enter cabinet.
7. Add one item to shipping.
8. Exchange one eligible stored item.
9. Submit shipping.
10. Check orders and rewards.

Expected: all steps complete without console errors.

---

## Self-Review Notes

- Spec coverage: the plan covers series-scoped browsing, sealed purchase, online opening, collection cabinet, exchange rules, shipping/orders, completion rewards, visible rules, and first-version simulation boundaries.
- Placeholder scan: no unresolved markers or unspecified implementation steps remain.
- Type consistency: route names, store action names, and rule function names are defined before use.
