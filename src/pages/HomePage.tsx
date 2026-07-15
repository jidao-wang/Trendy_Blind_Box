import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { Navigate } from "../App";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { useBlindBox } from "../domain/store";

interface HomeSeriesFeature {
  id: string;
  title: string;
  theme: string;
  tag: string;
  price: number;
  salesLabel: string;
  image: string;
  routeSeriesId: string;
}

const heroSlides: HomeSeriesFeature[] = [
  {
    id: "hidden-mecha",
    title: "黑金机甲隐藏版",
    theme: "霓虹补给街区",
    tag: "销量 TOP 1",
    price: 69,
    salesLabel: "近 7 日 3,240 人关注",
    image: "linear-gradient(135deg, #17151f, #7d5cff 36%, #20c7e8 68%, #ffd43b)",
    routeSeriesId: "cyber-street",
  },
  {
    id: "hidden-moon",
    title: "月光异兽隐藏版",
    theme: "都市异兽档案",
    tag: "销量 TOP 2",
    price: 59,
    salesLabel: "隐藏款热度上升",
    image: "linear-gradient(135deg, #fff3a8, #ff4fa3 42%, #20c7e8 72%, #17151f)",
    routeSeriesId: "sweet-beast",
  },
  {
    id: "hidden-idol",
    title: "星轨偶像隐藏版",
    theme: "星轨舞台企划",
    tag: "销量 TOP 3",
    price: 79,
    salesLabel: "直播间收藏榜",
    image: "linear-gradient(135deg, #27143d, #ff4fa3 46%, #ffd43b)",
    routeSeriesId: "star-stage",
  },
  {
    id: "hidden-diner",
    title: "午夜店长隐藏版",
    theme: "怪味便利店",
    tag: "销量 TOP 4",
    price: 65,
    salesLabel: "复购率领先",
    image: "linear-gradient(135deg, #123a42, #43d49b 45%, #ffd43b 76%, #ff5b57)",
    routeSeriesId: "strange-diner",
  },
  {
    id: "hidden-dragon",
    title: "龙骨涂装隐藏版",
    theme: "街头龙骨联盟",
    tag: "销量 TOP 5",
    price: 89,
    salesLabel: "稀有款搜索高",
    image: "linear-gradient(135deg, #17151f, #ff5b57 42%, #ffd43b 70%, #20c7e8)",
    routeSeriesId: "dragon-bone",
  },
];

const heroCarouselIntervalMs = 5000;

const hotSeries: HomeSeriesFeature[] = [
  heroSlides[0],
  heroSlides[1],
  heroSlides[2],
  heroSlides[3],
  heroSlides[4],
];

const newSeries: HomeSeriesFeature[] = [
  {
    id: "new-galaxy-cafe",
    title: "银河咖啡馆",
    theme: "透明饮品与太空制服",
    tag: "新品发售",
    price: 62,
    salesLabel: "首发限定包装",
    image: "linear-gradient(135deg, #1c245c, #20c7e8 42%, #fff3a8)",
    routeSeriesId: "galaxy-cafe",
  },
  {
    id: "new-arcade",
    title: "像素电玩城",
    theme: "复古街机与像素角色",
    tag: "新品发售",
    price: 66,
    salesLabel: "新客收藏热",
    image: "linear-gradient(135deg, #17151f, #43d49b 38%, #ff4fa3 68%, #ffd43b)",
    routeSeriesId: "pixel-arcade",
  },
  {
    id: "new-snow-lab",
    title: "雪境研究所",
    theme: "冰晶样本与实验服",
    tag: "新品发售",
    price: 72,
    salesLabel: "冬季限定",
    image: "linear-gradient(135deg, #e9fbff, #20c7e8 42%, #7d5cff)",
    routeSeriesId: "snow-lab",
  },
  {
    id: "new-rhythm",
    title: "节拍仓库",
    theme: "DJ 台、耳机与夜场灯牌",
    tag: "新品发售",
    price: 76,
    salesLabel: "潮流音乐主题",
    image: "linear-gradient(135deg, #17151f, #ff4fa3 34%, #20c7e8 72%)",
    routeSeriesId: "rhythm-warehouse",
  },
  {
    id: "new-forest",
    title: "森林邮局",
    theme: "信件、徽章与小型精灵",
    tag: "新品发售",
    price: 58,
    salesLabel: "轻收藏系列",
    image: "linear-gradient(135deg, #2f5d3f, #43d49b 48%, #fff3a8)",
    routeSeriesId: "forest-post",
  },
  {
    id: "new-metro",
    title: "地下铁少年",
    theme: "车票编号与城市制服",
    tag: "新品发售",
    price: 69,
    salesLabel: "城市主题新作",
    image: "linear-gradient(135deg, #222831, #ffd43b 36%, #20c7e8)",
    routeSeriesId: "metro-kids",
  },
];

const spotlightSeries: HomeSeriesFeature[] = [
  {
    id: "spot-crystal",
    title: "水晶甜心宇宙",
    theme: "高饱和透明件",
    tag: "系列推荐",
    price: 75,
    salesLabel: "适合礼盒陈列",
    image: "linear-gradient(135deg, #ff4fa3, #ffd43b 45%, #20c7e8)",
    routeSeriesId: "crystal-sweet",
  },
  {
    id: "spot-oni",
    title: "鬼面涂鸦社",
    theme: "面具、喷绘与街头符号",
    tag: "系列推荐",
    price: 83,
    salesLabel: "强视觉主题",
    image: "linear-gradient(135deg, #17151f, #ff5b57 48%, #7d5cff)",
    routeSeriesId: "oni-graffiti",
  },
  {
    id: "spot-pet",
    title: "电子宠物站",
    theme: "掌机宠物与像素挂件",
    tag: "系列推荐",
    price: 61,
    salesLabel: "适合连抽",
    image: "linear-gradient(135deg, #20c7e8, #43d49b 45%, #ffd43b)",
    routeSeriesId: "electronic-pet",
  },
  {
    id: "spot-magic",
    title: "魔法便利贴",
    theme: "咒语贴纸与迷你书包",
    tag: "系列推荐",
    price: 64,
    salesLabel: "轻奇幻主题",
    image: "linear-gradient(135deg, #7d5cff, #ff4fa3 45%, #fff3a8)",
    routeSeriesId: "magic-sticker",
  },
  {
    id: "spot-racing",
    title: "疾速车库",
    theme: "赛车头盔与维修章",
    tag: "系列推荐",
    price: 88,
    salesLabel: "男生向收藏",
    image: "linear-gradient(135deg, #17151f, #ffd43b 34%, #ff5b57 70%)",
    routeSeriesId: "speed-garage",
  },
  {
    id: "spot-aquarium",
    title: "夜光水族馆",
    theme: "发光海洋生物",
    tag: "系列推荐",
    price: 68,
    salesLabel: "夜光材质",
    image: "linear-gradient(135deg, #092536, #20c7e8 42%, #7d5cff)",
    routeSeriesId: "night-aquarium",
  },
  {
    id: "spot-campus",
    title: "放课后社团",
    theme: "制服、社团徽章与道具",
    tag: "系列推荐",
    price: 59,
    salesLabel: "泛二次元主题",
    image: "linear-gradient(135deg, #fff3a8, #43d49b 42%, #20c7e8)",
    routeSeriesId: "after-school",
  },
  {
    id: "spot-ninja",
    title: "忍者速递局",
    theme: "包裹、符纸与夜行装",
    tag: "系列推荐",
    price: 73,
    salesLabel: "动作感主题",
    image: "linear-gradient(135deg, #17151f, #43d49b 40%, #ff4fa3)",
    routeSeriesId: "ninja-delivery",
  },
  {
    id: "spot-museum",
    title: "迷你博物馆",
    theme: "展柜、编号牌与收藏证",
    tag: "系列推荐",
    price: 78,
    salesLabel: "收藏展示向",
    image: "linear-gradient(135deg, #f7ead4, #ffd43b 44%, #7d5cff)",
    routeSeriesId: "mini-museum",
  },
];

const playFlowSteps = [
  {
    title: "盲盒直购",
    text: "保留未知感，按系列随机发出未拆封实体盲盒。",
  },
  {
    title: "线上开盒",
    text: "付款后立即揭晓款式，结果进入对应系列收藏柜。",
  },
  {
    title: "收藏柜暂存",
    text: "满意的商品可申请发货并进入订单中心，不满意的先暂存等待兑换。",
  },
  {
    title: "心愿池兑换",
    text: "开盒次数与暂存材料满足条件后，可换同系列库存款。",
  },
  {
    title: "集齐奖励",
    text: "完成系列收集后，领取实体礼盒、证书或编号卡奖励。",
  },
  {
    title: "订单中心",
    text: "直购、开盒与发货订单按时间记录，统一查看后续状态。",
  },
];

export function HomePage({ navigate }: { navigate: Navigate }) {
  const { state } = useBlindBox();
  const [slideIndex, setSlideIndex] = useState(0);
  const [isCarouselPausedByUser, setCarouselPausedByUser] = useState(false);
  const [isCarouselHovered, setCarouselHovered] = useState(false);
  const [isCarouselFocused, setCarouselFocused] = useState(false);
  const [isFocusPauseOverridden, setFocusPauseOverridden] = useState(false);
  const isCarouselPaused =
    isCarouselPausedByUser || isCarouselHovered || (isCarouselFocused && !isFocusPauseOverridden);
  const carouselOffset = slideIndex === 0 ? 0 : slideIndex * -100;
  const firstSeriesId = state.series[0]?.id ?? "cyber-street";

  useEffect(() => {
    if (isCarouselPaused) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSlideIndex((value) => (value + 1) % heroSlides.length);
    }, heroCarouselIntervalMs);

    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  function toggleCarouselPlayback() {
    if (isCarouselPausedByUser) {
      setCarouselPausedByUser(false);
      setFocusPauseOverridden(true);
      return;
    }

    setCarouselPausedByUser(true);
  }

  function renderSeriesCard(item: HomeSeriesFeature, variant = "") {
    return (
      <Card className={`home-topic-card series-feature-card ${variant}`.trim()} key={item.id}>
        <div className="series-feature-art" style={{ background: item.image }}>
          <span>{item.title.slice(0, 2)}</span>
        </div>
        <div>
          <p className="topic-series">{item.tag}</p>
          <h3>{item.title}</h3>
          <p>{item.theme}</p>
          <p className="sales-label">{item.salesLabel}</p>
        </div>
        <div className="topic-card-footer">
          <span>¥{item.price}</span>
          <Button onClick={() => navigate({ name: "seriesDetail", seriesId: item.routeSeriesId })}>查看系列</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="page page-home">
      <section className="hero-panel home-hero">
        <div className="hero-grid home-hero-grid">
          <div className="home-hero-copy">
            <p className="eyebrow">作品集演示原型</p>
            <h1>潮玩盲盒玩法演示</h1>
            <div className="home-play-intro">
              <p>
                <strong>从购买到收藏：</strong>
                用一个可点击的商城原型展示盲盒直购、线上开盒、暂存、兑换、发货和集齐奖励。
              </p>
              <p>
                <strong>演示模式：</strong>
                支付、库存和订单均为模拟数据，重点呈现玩法闭环和页面体验。
              </p>
            </div>
            <div className="inline-actions home-hero-actions">
              <Button onClick={() => navigate({ name: "series" })}>浏览盲盒系列</Button>
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId: firstSeriesId })}>
                体验线上开盒
              </Button>
            </div>
          </div>

          <div
            aria-label="首页销量前五轮播"
            className="home-secret-carousel"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setCarouselFocused(false);
                setFocusPauseOverridden(false);
              }
            }}
            onFocus={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setCarouselFocused(true);
                setFocusPauseOverridden(false);
              }
            }}
            onMouseEnter={() => setCarouselHovered(true)}
            onMouseLeave={() => setCarouselHovered(false)}
          >
            <div className="secret-carousel-viewport">
              <div
                aria-label="首页销量前五轮播轨道"
                className="secret-carousel-track"
                style={{ transform: `translateX(${carouselOffset}%)` }}
              >
                {heroSlides.map((slide) => (
                  <div className="secret-slide-card" key={slide.id} style={{ background: slide.image }}>
                    <p className="eyebrow">{slide.tag}</p>
                    <div className="secret-token">{slide.title.slice(0, 2)}</div>
                    <h2>{slide.title}</h2>
                    <p>{slide.theme}</p>
                    <p>{slide.salesLabel}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="carousel-controls" aria-label="销量前五轮播">
              <button
                aria-label="上一张销量系列"
                type="button"
                onClick={() => setSlideIndex((value) => (value - 1 + heroSlides.length) % heroSlides.length)}
              >
                <ChevronLeft size={18} />
              </button>
              <span>
                {slideIndex + 1}/{heroSlides.length}
              </span>
              <button
                aria-label={isCarouselPausedByUser ? "播放轮播" : "暂停轮播"}
                type="button"
                onClick={toggleCarouselPlayback}
              >
                {isCarouselPausedByUser ? <Play size={18} /> : <Pause size={18} />}
              </button>
              <button
                aria-label="下一张销量系列"
                type="button"
                onClick={() => setSlideIndex((value) => (value + 1) % heroSlides.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="home-play-flow-section">
        <div className="topic-heading">
          <div>
            <p className="eyebrow">Demo Flow</p>
            <h2>玩法闭环</h2>
            <p>这部分用于作品集展示，让观看者快速理解项目不是普通商品列表，而是一套盲盒收集玩法。</p>
          </div>
          <div className="home-demo-note">运营控制台入口已预留，下一阶段扩展后台演示。</div>
        </div>
        <div className="play-flow-grid">
          {playFlowSteps.map((step, index) => (
            <Card className="play-flow-card" key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="home-topic-section hot-topic-section" id="hot-section">
        <div className="topic-heading">
          <div>
            <p className="eyebrow">本周热卖</p>
            <h2>本周热卖系列</h2>
            <p>按主题系列分类展示热卖内容，优先放销量高、隐藏款关注度高的系列。</p>
          </div>
          <Button variant="ghost" onClick={() => navigate({ name: "series" })}>
            更多
          </Button>
        </div>
        <div className="home-topic-strip">{hotSeries.map((item) => renderSeriesCard(item, "hot-series-card"))}</div>
      </section>

      <section className="home-topic-section new-topic-section">
        <div className="topic-heading">
          <div>
            <p className="eyebrow">新品发售</p>
            <h2>新品发售系列</h2>
            <p>新品专题与热卖专题同级展示，承接近期上新、联名和限定主题。</p>
          </div>
          <Button variant="ghost" onClick={() => navigate({ name: "series" })}>
            更多
          </Button>
        </div>
        <div className="home-topic-strip">{newSeries.map((item) => renderSeriesCard(item, "new-series-card"))}</div>
      </section>

      <section className="home-topic-section spotlight-topic-section">
        <div className="topic-heading">
          <div>
            <p className="eyebrow">系列推荐</p>
            <h2>精选主题系列</h2>
            <p>这里放更丰富的视觉主题，数量更多，并且不重复热卖和新品专题内容。</p>
          </div>
          <Button variant="ghost" onClick={() => navigate({ name: "series" })}>
            更多
          </Button>
        </div>
        <div className="home-topic-grid">{spotlightSeries.map((item) => renderSeriesCard(item, "spotlight-series-card"))}</div>
      </section>
    </div>
  );
}
