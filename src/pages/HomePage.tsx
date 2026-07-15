import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { Navigate } from "../App";
import cyberStreetLaunch from "../assets/cyber-street-launch.webp";
import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { ProductArtwork } from "../components/ProductArtwork";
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
const hotSeries = heroSlides.slice(0, 3);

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
];

const playFlowSteps = [
  { title: "盲盒直购", text: "保留未知感，按系列随机发出未拆封实体盲盒。" },
  { title: "线上开盒", text: "付款后立即揭晓款式，结果进入对应系列收藏柜。" },
  { title: "收藏柜暂存", text: "满意的商品可申请发货，不满意的先暂存等待兑换。" },
  { title: "心愿池兑换", text: "开盒次数与暂存材料满足条件后，可换同系列库存款。" },
  { title: "集齐奖励", text: "完成系列收集后，领取实体礼盒、证书或编号卡奖励。" },
  { title: "订单中心", text: "直购、开盒与发货订单按时间记录，统一查看后续状态。" },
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
  const featuredSeries = state.series.find((item) => item.id === "cyber-street") ?? state.series[0];
  const featuredSeriesId = featuredSeries?.id ?? "cyber-street";
  const featuredStyles = state.itemStyles.filter((item) => item.seriesId === featuredSeriesId);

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
          <Button onClick={() => navigate({ name: "seriesDetail", seriesId: item.routeSeriesId })}>
            查看系列
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="page page-home">
      <section className="home-hero">
        <div className="home-hero-layout">
          <div className="home-hero-copy">
            <p className="eyebrow">Trendy Blind Box / 本周主推</p>
            <h1>{featuredSeries?.name ?? "霓虹补给街区"}</h1>
            <h2>潮玩盲盒玩法演示</h2>
            <p className="home-hero-description">
              原创街头机甲潮玩登场。在线揭晓款式，放入收藏柜，继续补齐整套或兑换心愿款。
            </p>
            <div className="hero-commerce-row" aria-label="主推系列商品信息">
              <span>本周热卖</span>
              <strong>单盒 ¥{featuredSeries?.price ?? 69}</strong>
              <span>{featuredStyles.length} 个款式</span>
            </div>
            <div className="inline-actions home-hero-actions">
              <Button variant="secondary" onClick={() => navigate({ name: "openBox", seriesId: featuredSeriesId })}>
                立即体验开盒
              </Button>
              <Button variant="ghost" onClick={() => navigate({ name: "series" })}>
                浏览全部系列
              </Button>
            </div>
          </div>
          <ProductArtwork
            alt="霓虹补给街区潮玩与盲盒包装陈列"
            className="home-hero-artwork"
            fallback="霓虹补给街区"
            src={cyberStreetLaunch}
          />
        </div>
      </section>

      <section className="featured-release-band">
        <div className="topic-heading">
          <div>
            <p className="eyebrow">本周发售</p>
            <h2>销量隐藏款速览</h2>
            <p>五个热门系列自动轮播；可暂停、切换并直接查看系列。</p>
          </div>
          <Button variant="ghost" onClick={() => navigate({ name: "seriesDetail", seriesId: heroSlides[slideIndex].routeSeriesId })}>
            查看当前系列
          </Button>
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
                  <h3>{slide.title}</h3>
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
      </section>

      <section className="home-play-flow-section">
        <div className="topic-heading">
          <div>
            <p className="eyebrow">Demo Flow</p>
            <h2>玩法闭环</h2>
            <p>从购买、开盒和收藏，到兑换、奖励与订单状态，完整呈现盲盒体验。</p>
          </div>
          <div className="home-demo-note">运营控制台保留为独立顶部入口。</div>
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

      <section className="recommendation-band">
        <div className="topic-heading recommendation-heading">
          <div>
            <p className="eyebrow">系列选购</p>
            <h2>按发售节奏浏览</h2>
            <p>热卖、新品和精选主题分组呈现，减少重复列表。</p>
          </div>
          <Button variant="ghost" onClick={() => navigate({ name: "series" })}>
            全部系列
          </Button>
        </div>
        <div className="home-recommendation-group hot-recommendation-group">
          <div className="recommendation-label">
            <strong>本周热卖</strong>
            <span>03</span>
          </div>
          <div className="home-topic-strip">{hotSeries.map((item) => renderSeriesCard(item, "hot-series-card"))}</div>
        </div>
        <div className="home-recommendation-group new-recommendation-group">
          <div className="recommendation-label">
            <strong>新品发售</strong>
            <span>03</span>
          </div>
          <div className="home-topic-strip">{newSeries.map((item) => renderSeriesCard(item, "new-series-card"))}</div>
        </div>
        <div className="home-recommendation-group spotlight-recommendation-group">
          <div className="recommendation-label">
            <strong>精选推荐</strong>
            <span>06</span>
          </div>
          <div className="home-topic-grid">
            {spotlightSeries.map((item) => renderSeriesCard(item, "spotlight-series-card"))}
          </div>
        </div>
      </section>
    </div>
  );
}
