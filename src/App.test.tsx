import "@testing-library/jest-dom/vitest";
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "./App";

describe("app page flow", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it("positions the home page as a portfolio gameplay demo with an operator console entry", () => {
    render(<App />);

    expect(screen.getByText("作品集演示模式")).toBeInTheDocument();
    expect(screen.getByText("演示账号：ACG 玩家 001")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "潮玩盲盒玩法演示" })).toBeInTheDocument();
    expect(screen.getByText("Trendy Blind Box / 本周主推")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "浏览全部系列" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "立即体验开盒" })).toBeInTheDocument();
    expect(screen.getByText("玩法闭环")).toBeInTheDocument();
    expect(screen.getByText("心愿池兑换")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "运营控制台" }));

    expect(screen.getByRole("heading", { name: "运营控制台" })).toBeInTheDocument();
    expect(screen.getByText("后台会在下一阶段扩展为系列、库存、订单与奖励配置。")).toBeInTheDocument();
  });

  it("presents the featured blind-box series as the primary home signal", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "霓虹补给街区" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "霓虹补给街区潮玩与盲盒包装陈列" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "立即体验开盒" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "浏览全部系列" })).toBeInTheDocument();
    expect(screen.getByText("单盒 ¥69")).toBeInTheDocument();
    expect(screen.getByText("8 个款式")).toBeInTheDocument();
  });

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
      const pauseButton = screen.getByRole("button", { name: "暂停轮播" });
      fireEvent.click(pauseButton);
      const playButton = screen.getByRole("button", { name: "播放轮播" });
      expect(playButton).not.toHaveAttribute("aria-pressed");
      act(() => vi.advanceTimersByTime(10000));
      expect(screen.getByText("1/5")).toBeInTheDocument();
      fireEvent.click(playButton);
      act(() => vi.advanceTimersByTime(5000));
      expect(screen.getByText("2/5")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("pauses the home hero carousel while hovered", () => {
    vi.useFakeTimers();

    try {
      render(<App />);

      const carousel = screen.getByLabelText("首页销量前五轮播");
      expect(screen.getByText("1/5")).toBeInTheDocument();

      fireEvent.mouseEnter(carousel);
      act(() => {
        vi.advanceTimersByTime(6000);
      });

      expect(screen.getByText("1/5")).toBeInTheDocument();

      fireEvent.mouseLeave(carousel);
      act(() => {
        vi.advanceTimersByTime(5000);
      });

      expect(screen.getByText("2/5")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("pauses the home hero carousel while keyboard focus is inside it", () => {
    vi.useFakeTimers();

    try {
      render(<App />);

      fireEvent.focus(screen.getByRole("button", { name: "上一张销量系列" }));
      act(() => {
        vi.advanceTimersByTime(5000);
      });

      expect(screen.getByText("1/5")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps playing after an explicit resume while focus moves within the carousel", () => {
    vi.useFakeTimers();

    try {
      render(<App />);

      const pauseButton = screen.getByRole("button", { name: "暂停轮播" });
      fireEvent.focus(pauseButton);
      fireEvent.click(pauseButton);
      const playButton = screen.getByRole("button", { name: "播放轮播" });
      fireEvent.click(playButton);

      const nextButton = screen.getByRole("button", { name: "下一张销量系列" });
      fireEvent.blur(playButton, { relatedTarget: nextButton });
      fireEvent.focus(nextButton, { relatedTarget: playButton });
      act(() => {
        vi.advanceTimersByTime(5000);
      });

      expect(screen.getByText("2/5")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("labels the series navigation as blind box series", () => {
    render(<App />);

    const mainNav = screen.getByRole("navigation", { name: "主导航" });
    expect(within(mainNav).getByRole("button", { name: "盲盒系列" })).toBeInTheDocument();
    expect(within(mainNav).queryByRole("button", { name: /全部系列/ })).not.toBeInTheDocument();
    expect(within(mainNav).queryByRole("button", { name: "发货清单" })).not.toBeInTheDocument();
  });

  it("exposes five consumer destinations in mobile navigation", () => {
    render(<App />);

    const mobileNav = screen.getByLabelText("移动端主导航");
    expect(within(mobileNav).getAllByRole("button")).toHaveLength(5);
    expect(within(mobileNav).queryByRole("button", { name: "运营控制台" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "运营控制台" })).toBeInTheDocument();

    fireEvent.click(within(mobileNav).getByRole("button", { name: "订单" }));

    expect(screen.getByRole("heading", { name: "订单中心" })).toBeInTheDocument();
  });

  it("keeps the series detail page as a showcase with separate purchase and online opening entrances", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);

    expect(screen.getByRole("button", { name: "盲盒直购" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "在线开盒" })).toBeInTheDocument();
    expect(screen.getByText("系列说明")).toBeInTheDocument();
    expect(screen.queryByText("未拆封实物购买")).not.toBeInTheDocument();
    expect(screen.queryByText("概率公示")).not.toBeInTheDocument();
    expect(screen.queryByText("线上开盒入口")).not.toBeInTheDocument();
  });

  it("shows product-specific artwork on the cyber street commerce pages", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);
    expect(screen.getByRole("img", { name: "霓虹补给街区系列潮玩阵容" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "在线开盒" }));

    expect(screen.getByRole("img", { name: "霓虹补给街区密封盲盒包装" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "模拟付款并开盒" })).toBeInTheDocument();
  });

  it("uses a request-free fallback for series without local artwork", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[1]);

    expect(screen.getByRole("heading", { level: 1, name: "都市异兽档案" })).toBeInTheDocument();
    expect(screen.queryByRole("img", { name: "都市异兽档案系列潮玩阵容" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "在线开盒" }));
    expect(screen.queryByRole("img", { name: "都市异兽档案密封盲盒包装" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "查看系列规则" }));
    fireEvent.click(screen.getByRole("button", { name: "盲盒直购" }));
    expect(screen.queryByRole("img", { name: "都市异兽档案密封盲盒包装" })).not.toBeInTheDocument();
  });

  it("marks series navigation as current on series commerce subpages", () => {
    render(<App />);

    const mainNav = screen.getByRole("navigation", { name: "主导航" });
    const mobileNav = screen.getByRole("navigation", { name: "移动端主导航" });
    fireEvent.click(within(mainNav).getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);

    expect(within(mainNav).getByRole("button", { name: "盲盒系列" })).toHaveAttribute("aria-current", "page");
    expect(within(mobileNav).getByRole("button", { name: "系列" })).toHaveAttribute("aria-current", "page");
  });

  it("opens a standalone sealed purchase page from a series detail page", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "盲盒直购" }));

    expect(screen.getByRole("heading", { name: "霓虹补给街区 盲盒购买" })).toBeInTheDocument();
    expect(screen.getByText("Sealed Order")).toBeInTheDocument();
    expect(screen.getByText("所购潮玩盲盒数")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "确认购买" })).toBeInTheDocument();
    expect(screen.queryByText("改为线上开盒")).not.toBeInTheDocument();
  });

  it("shows a completed order dialog after confirming a sealed purchase", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "盲盒直购" }));
    fireEvent.click(screen.getByRole("button", { name: "确认购买" }));

    const dialog = screen.getByRole("dialog", { name: "订单已完成" });
    expect(within(dialog).getByText("已生成盲盒直购订单，具体款式保持未知，后续可在订单中心查看。")).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "继续逛" })).toBeInTheDocument();
    expect(within(dialog).queryByRole("button", { name: "继续逛系列" })).not.toBeInTheDocument();
  });

  it("shows probability and online opening rules only on the online opening page", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "在线开盒" })[0]);

    expect(screen.getByText("概率公示")).toBeInTheDocument();
    expect(screen.getByText("线上开盒规则")).toBeInTheDocument();
    expect(screen.getByText("基础款")).toBeInTheDocument();
    expect(screen.getByText("实际抽取会以当前线上开盒池可用库存为准，某个稀有度当前无库存时不会被抽出。")).toBeInTheDocument();
  });

  it("shows online opening results and reveal controls in a dialog after payment", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "在线开盒" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "模拟付款并开盒" }));

    const dialog = screen.getByRole("dialog", { name: "开盒结果" });
    expect(within(dialog).getByText("开盒成功，结果已进入本系列收藏柜。")).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "逐个揭晓" })).toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "一键全部揭晓" })).toBeInTheDocument();
    expect(within(dialog).queryByRole("button", { name: "先不揭晓" })).not.toBeInTheDocument();
    expect(within(dialog).getByRole("button", { name: "继续开盒" })).toBeInTheDocument();
    expect(within(dialog).getByText("等待揭晓")).toBeInTheDocument();
  });

  it("lets users switch a series cabinet between owned and missing styles", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "我的收藏柜" }));

    expect(screen.getAllByText("未收集").length).toBeGreaterThan(0);
    fireEvent.click(screen.getAllByRole("button", { name: "进入系列收藏柜" })[0]);

    expect(screen.getByRole("button", { name: "去抽盒" })).toBeInTheDocument();
    expect(screen.getByText("已收集")).toBeInTheDocument();
    expect(screen.queryByText("已集齐")).not.toBeInTheDocument();
    expect(screen.getByText("收藏进度")).toBeInTheDocument();
    expect(screen.queryByText("集齐进度")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "已拥有" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "未拥有" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "待发货" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "未拥有" }));
    const missingList = screen.getByLabelText("未拥有款式");
    expect(within(missingList).getByText("街区跳频兔")).toBeInTheDocument();
  });

  it("classifies cabinet series by whether the series has any collected item", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "我的收藏柜" }));

    expect(screen.getByRole("button", { name: "全部系列" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "已收集" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "未收集" })).toBeInTheDocument();
    expect(screen.getAllByText("已收集").length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole("button", { name: "已收集" }));
    expect(screen.getByRole("heading", { name: "霓虹补给街区" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "都市异兽档案" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "星轨舞台企划" })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "未收集" }));
    expect(screen.queryByRole("heading", { name: "霓虹补给街区" })).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "星轨舞台企划" })).toBeInTheDocument();
  });

  it("shows owned style quantities in the series cabinet", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "我的收藏柜" }));
    fireEvent.click(screen.getAllByRole("button", { name: "进入系列收藏柜" })[0]);

    const ownedList = screen.getByLabelText("已拥有款式");
    expect(within(ownedList).getAllByText("持有 1 个").length).toBeGreaterThan(0);
  });

  it("asks for confirmation before exchange and lets users pick downgrade basic styles", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "我的收藏柜" }));
    fireEvent.click(screen.getAllByRole("button", { name: "进入系列收藏柜" })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: "去兑换" })[1]);

    expect(screen.getAllByText("选择基础款组合").length).toBeGreaterThan(1);
    expect(screen.getByText("涂鸦巡逻熊 / 街区跳频兔")).toBeInTheDocument();
    expect(screen.getByText("涂鸦巡逻熊 / 滑板信号猫")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "确认兑换" }));
    const dialog = screen.getByRole("dialog", { name: "确认兑换" });
    expect(within(dialog).getByText("兑换后原商品会变为已兑换，不能再发货。")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "确认兑换" }));

    const successDialog = screen.getByRole("dialog", { name: "兑换成功" });
    expect(within(successDialog).getByText("兑换成功，新商品已进入收藏柜；原商品不可发货。")).toBeInTheDocument();
    expect(within(successDialog).getByRole("button", { name: "查看收藏柜" })).toBeInTheDocument();
  });

  it("creates a shipping order from the cabinet and sends users to the order center", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "我的收藏柜" }));
    fireEvent.click(screen.getAllByRole("button", { name: "进入系列收藏柜" })[0]);
    fireEvent.click(screen.getAllByRole("button", { name: "申请发货" })[0]);

    const dialog = screen.getByRole("dialog", { name: "已生成发货订单" });
    expect(within(dialog).getByText("已生成发货订单，可在订单中心查看物流状态。")).toBeInTheDocument();
    fireEvent.click(within(dialog).getByRole("button", { name: "查看订单中心" }));

    expect(screen.getByRole("heading", { name: "订单中心" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "发货订单" })).toBeInTheDocument();
    expect(screen.getByText(/已开盒商品发货/)).toBeInTheDocument();
    expect(screen.getByText("来自收藏柜申请发货的已开盒商品。")).toBeInTheDocument();
    expect(screen.getByText("共 1 件")).toBeInTheDocument();
  });

  it("groups the order center by all, sealed purchase, online opening, and status", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));
    fireEvent.click(screen.getAllByRole("button", { name: "查看系列" })[0]);
    fireEvent.click(screen.getByRole("button", { name: "盲盒直购" }));
    fireEvent.change(screen.getByRole("spinbutton"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "确认购买" }));
    fireEvent.click(screen.getByRole("button", { name: "查看订单中心" }));

    expect(screen.getByRole("button", { name: "全部订单" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "盲盒直购" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "在线开盒" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "发货订单" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "待发货" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "已发货" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "已到货" })).toBeInTheDocument();
    expect(screen.queryByText("合并发货")).not.toBeInTheDocument();
    expect(screen.getAllByText("盲盒直购").length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText("数量：2")).toBeInTheDocument();
    expect(screen.queryByText("数量：1")).not.toBeInTheDocument();
    expect(screen.getByText("款式保持未知，后续按物流状态更新。")).toBeInTheDocument();
    expect(screen.getByText("共 2 件")).toBeInTheDocument();
    expect(screen.getByText(/订单号/)).toBeInTheDocument();
    expect(screen.getByText(/交易时间/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "在线开盒" }));
    expect(screen.getByText("当前筛选下暂无订单")).toBeInTheDocument();
  });

  it("places the order page eyebrow below the order center title", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "订单中心" }));

    const title = screen.getByRole("heading", { name: "订单中心" });
    const eyebrow = screen.getByText("Orders");
    expect(title.compareDocumentPosition(eyebrow) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("opens a reward preview dialog from the reward page", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "集齐奖励" }));

    expect(screen.getByRole("heading", { name: "收集领奖" })).toBeInTheDocument();
    expect(screen.getAllByText("收藏进度").length).toBeGreaterThan(0);
    expect(screen.queryByText(/还差 \d+ 个有效款式/)).not.toBeInTheDocument();
    expect(screen.queryByText("有效收藏")).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole("button", { name: "奖励预览" })[0]);

    const dialog = screen.getByRole("dialog", { name: "奖励预览" });
    expect(within(dialog).getByText("霓虹补给街区限定收藏礼盒")).toBeInTheDocument();
  });

  it("jumps to the top without smooth scrolling when navigating between sections", () => {
    const scrollTo = vi.spyOn(window, "scrollTo").mockImplementation(() => undefined);
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "盲盒系列" }));

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });
  });
});
