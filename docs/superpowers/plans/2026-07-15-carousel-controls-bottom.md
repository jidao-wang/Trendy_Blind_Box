# 销量轮播控制条下置实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 让首页销量轮播控制条在所有视口下都位于轮播卡片下方并水平居中。

**Architecture:** 只调整 `src/styles.css` 中销量轮播的布局规则。宽屏基础样式改为单列网格与横向控制条，并删除 `max-width: 940px` 中已无必要的重复覆盖；轮播 React 状态和交互逻辑保持不变。

**Tech Stack:** React、原生 CSS、Vitest、Vite、本地浏览器响应式验收

## Global Constraints

- 保持轮播自动播放、上一张、下一张、暂停/播放和页码行为不变。
- 保持轮播按钮 44x44px、12px 间距和现有可访问名称不变。
- 不修改轮播卡片内容、颜色、数据或“玩法闭环”区块。
- 1440px 与 910px 宽视口均不得出现横向溢出。

---

### Task 1: 将销量轮播控制条固定在卡片下方

**Files:**
- Modify: `src/styles.css:1584-1595`
- Modify: `src/styles.css:2440-2446`

**Interfaces:**
- Consumes: `.featured-release-band .home-secret-carousel` 与 `.featured-release-band .carousel-controls` 现有类名。
- Produces: 所有视口统一的单列轮播布局和横向居中控制条。

- [ ] **Step 1: 在宽屏浏览器中记录失败基线**

在 1440x900 视口读取计算样式和元素边界：

```js
const carousel = document.querySelector(".featured-release-band .home-secret-carousel");
const viewport = document.querySelector(".featured-release-band .secret-carousel-viewport");
const controls = document.querySelector(".featured-release-band .carousel-controls");
({
  columns: getComputedStyle(carousel).gridTemplateColumns,
  direction: getComputedStyle(controls).flexDirection,
  viewportBottom: viewport.getBoundingClientRect().bottom,
  controlsTop: controls.getBoundingClientRect().top,
});
```

Expected before implementation: `columns` contains two tracks, `direction` is `column`，且控制条位于卡片右侧而不是下方。

- [ ] **Step 2: 写入最小 CSS 实现**

把基础规则改为：

```css
.featured-release-band .home-secret-carousel {
  grid-template-columns: 1fr;
  align-items: stretch;
}

.featured-release-band .carousel-controls {
  flex-direction: row;
}
```

删除 `@media (max-width: 940px)` 中以下重复覆盖：

```css
.featured-release-band .home-secret-carousel {
  grid-template-columns: 1fr;
}

.featured-release-band .carousel-controls {
  flex-direction: row;
}
```

- [ ] **Step 3: 验证宽屏与 910px 布局转绿**

在 1440x900 和 910x698 视口重复 Step 1 的读取。

Expected: `columns` 为单列、`direction` 为 `row`、`controlsTop >= viewportBottom`，页面 `scrollWidth <= innerWidth`。

- [ ] **Step 4: 运行自动化验证和生产构建**

```bash
pnpm run test
pnpm run build
pnpm run build:pages
git diff --check
```

Expected: 4 个测试文件、44 个测试通过；两种构建退出码均为 0；无空白错误。

- [ ] **Step 5: 提交布局调整**

```bash
git add src/styles.css
git commit -m "style: place carousel controls below slides"
```
