import type { AppState, BlindBoxSeries, CollectionItem, InventoryItem, ItemStyle, Rarity } from "./types";

type SeriesSeed = Omit<BlindBoxSeries, "probabilities"> & {
  initials: string;
  stylePrefix: string;
  probabilities?: BlindBoxSeries["probabilities"];
};

const defaultProbabilities: BlindBoxSeries["probabilities"] = {
  basic: 70,
  advanced: 20,
  rare: 9,
  secret: 1,
};

const seriesSeeds: SeriesSeed[] = [
  {
    id: "cyber-street",
    name: "霓虹补给街区",
    subtitle: "机甲、涂鸦与城市夜行者的主题盲盒",
    description: "面向 ACG 潮玩玩家的主推系列，支持盲盒直购，也支持线上开盒后进入系列收藏柜。",
    price: 69,
    image: "linear-gradient(135deg, #17151f, #7d5cff 38%, #20c7e8 68%, #ffd43b)",
    releaseLabel: "本周热卖",
    openingLimit: 10,
    perOrderCap: 8,
    rewardName: "霓虹补给街区限定收藏礼盒",
    initials: "霓虹",
    stylePrefix: "cyber",
  },
  {
    id: "sweet-beast",
    name: "都市异兽档案",
    subtitle: "怪兽样本、甜味配色和隐藏编号的原创潮玩",
    description: "偏原创潮玩主题的轻量系列，适合线上开盒收集；集齐后可领取限定编号卡与实体礼盒。",
    price: 59,
    image: "linear-gradient(135deg, #fff3a8, #ff4fa3 42%, #20c7e8 72%, #17151f)",
    releaseLabel: "新品发售",
    openingLimit: 6,
    perOrderCap: 6,
    rewardName: "都市异兽档案编号收藏卡",
    initials: "异兽",
    stylePrefix: "sweet",
    probabilities: {
      basic: 72,
      advanced: 19,
      rare: 8,
      secret: 1,
    },
  },
  {
    id: "star-stage",
    name: "星轨舞台企划",
    subtitle: "偶像舞台、镭射票根和星轨应援道具",
    description: "偏舞台企划感的主题系列，适合展示隐藏款和限定编号卡。",
    price: 79,
    image: "linear-gradient(135deg, #27143d, #ff4fa3 46%, #ffd43b)",
    releaseLabel: "本周热卖",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "星轨舞台限定票根礼盒",
    initials: "星轨",
    stylePrefix: "stage",
  },
  {
    id: "strange-diner",
    name: "怪味便利店",
    subtitle: "午夜店长、怪味零食和便利店小怪物",
    description: "轻怪诞原创潮玩系列，适合做复购和整套陈列。",
    price: 65,
    image: "linear-gradient(135deg, #123a42, #43d49b 45%, #ffd43b 76%, #ff5b57)",
    releaseLabel: "本周热卖",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "怪味便利店收银台礼盒",
    initials: "便利",
    stylePrefix: "diner",
  },
  {
    id: "dragon-bone",
    name: "街头龙骨联盟",
    subtitle: "龙骨涂装、街头队徽和机能外套",
    description: "更偏男生向的潮玩系列，强调涂装、队徽和稀有部件。",
    price: 89,
    image: "linear-gradient(135deg, #17151f, #ff5b57 42%, #ffd43b 70%, #20c7e8)",
    releaseLabel: "本周热卖",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "街头龙骨联盟编号展示盒",
    initials: "龙骨",
    stylePrefix: "dragon",
  },
  {
    id: "galaxy-cafe",
    name: "银河咖啡馆",
    subtitle: "透明饮品、太空制服和星球杯垫",
    description: "新品发售系列，主打轻科幻咖啡馆场景和透明配件。",
    price: 62,
    image: "linear-gradient(135deg, #1c245c, #20c7e8 42%, #fff3a8)",
    releaseLabel: "新品发售",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "银河咖啡馆限定杯垫礼盒",
    initials: "银河",
    stylePrefix: "galaxy",
  },
  {
    id: "pixel-arcade",
    name: "像素电玩城",
    subtitle: "复古街机、像素角色和游戏币挂件",
    description: "新品发售系列，适合泛二次元和复古游戏玩家。",
    price: 66,
    image: "linear-gradient(135deg, #17151f, #43d49b 38%, #ff4fa3 68%, #ffd43b)",
    releaseLabel: "新品发售",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "像素电玩城通关纪念盒",
    initials: "像素",
    stylePrefix: "arcade",
  },
  {
    id: "snow-lab",
    name: "雪境研究所",
    subtitle: "冰晶样本、实验服和雪地编号牌",
    description: "冬季限定新品，偏清冷实验室与样本收集感。",
    price: 72,
    image: "linear-gradient(135deg, #e9fbff, #20c7e8 42%, #7d5cff)",
    releaseLabel: "新品发售",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "雪境研究所样本档案礼盒",
    initials: "雪境",
    stylePrefix: "snow",
  },
  {
    id: "rhythm-warehouse",
    name: "节拍仓库",
    subtitle: "DJ 台、耳机和夜场灯牌",
    description: "潮流音乐主题新品，适合做强节奏视觉专区。",
    price: 76,
    image: "linear-gradient(135deg, #17151f, #ff4fa3 34%, #20c7e8 72%)",
    releaseLabel: "新品发售",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "节拍仓库黑胶编号礼盒",
    initials: "节拍",
    stylePrefix: "rhythm",
  },
  {
    id: "forest-post",
    name: "森林邮局",
    subtitle: "信件、徽章和小型精灵",
    description: "轻收藏新品系列，适合低门槛补齐整套。",
    price: 58,
    image: "linear-gradient(135deg, #2f5d3f, #43d49b 48%, #fff3a8)",
    releaseLabel: "新品发售",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "森林邮局邮戳纪念盒",
    initials: "邮局",
    stylePrefix: "forest",
  },
  {
    id: "metro-kids",
    name: "地下铁少年",
    subtitle: "车票编号、城市制服和地铁线路牌",
    description: "城市主题新品，用车票和线路图承接收集玩法。",
    price: 69,
    image: "linear-gradient(135deg, #222831, #ffd43b 36%, #20c7e8)",
    releaseLabel: "新品发售",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "地下铁少年车票编号礼盒",
    initials: "地铁",
    stylePrefix: "metro",
  },
  {
    id: "crystal-sweet",
    name: "水晶甜心宇宙",
    subtitle: "高饱和透明件和星形底座",
    description: "吸睛系列，适合做礼盒陈列和透明材质展示。",
    price: 75,
    image: "linear-gradient(135deg, #ff4fa3, #ffd43b 45%, #20c7e8)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "水晶甜心宇宙透明礼盒",
    initials: "水晶",
    stylePrefix: "crystal",
  },
  {
    id: "oni-graffiti",
    name: "鬼面涂鸦社",
    subtitle: "面具、喷绘和街头符号",
    description: "吸睛系列，视觉冲击强，适合主题陈列。",
    price: 83,
    image: "linear-gradient(135deg, #17151f, #ff5b57 48%, #7d5cff)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "鬼面涂鸦社面具展示盒",
    initials: "鬼面",
    stylePrefix: "oni",
  },
  {
    id: "electronic-pet",
    name: "电子宠物站",
    subtitle: "掌机宠物、像素挂件和透明外壳",
    description: "吸睛系列，适合连抽和重复收藏。",
    price: 61,
    image: "linear-gradient(135deg, #20c7e8, #43d49b 45%, #ffd43b)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "电子宠物站掌机礼盒",
    initials: "宠物",
    stylePrefix: "pet",
  },
  {
    id: "magic-sticker",
    name: "魔法便利贴",
    subtitle: "咒语贴纸、迷你书包和符号卡",
    description: "吸睛系列，轻奇幻主题，适合泛二次元人群。",
    price: 64,
    image: "linear-gradient(135deg, #7d5cff, #ff4fa3 45%, #fff3a8)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "魔法便利贴咒语礼盒",
    initials: "魔法",
    stylePrefix: "magic",
  },
  {
    id: "speed-garage",
    name: "疾速车库",
    subtitle: "赛车头盔、维修章和号码牌",
    description: "吸睛系列，偏男生向收藏和车库陈列。",
    price: 88,
    image: "linear-gradient(135deg, #17151f, #ffd43b 34%, #ff5b57 70%)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "疾速车库维修箱礼盒",
    initials: "车库",
    stylePrefix: "garage",
  },
  {
    id: "night-aquarium",
    name: "夜光水族馆",
    subtitle: "发光海洋生物和透明水箱",
    description: "吸睛系列，强调夜光材质和展示柜灯光。",
    price: 68,
    image: "linear-gradient(135deg, #092536, #20c7e8 42%, #7d5cff)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "夜光水族馆灯箱礼盒",
    initials: "水族",
    stylePrefix: "aqua",
  },
  {
    id: "after-school",
    name: "放课后社团",
    subtitle: "制服、社团徽章和随身道具",
    description: "吸睛系列，偏日常 ACG 主题和轻剧情收集。",
    price: 59,
    image: "linear-gradient(135deg, #fff3a8, #43d49b 42%, #20c7e8)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "放课后社团徽章礼盒",
    initials: "社团",
    stylePrefix: "school",
  },
  {
    id: "ninja-delivery",
    name: "忍者速递局",
    subtitle: "包裹、符纸和夜行装",
    description: "吸睛系列，动作感更强，适合开盒展示。",
    price: 73,
    image: "linear-gradient(135deg, #17151f, #43d49b 40%, #ff4fa3)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "忍者速递局封印礼盒",
    initials: "忍者",
    stylePrefix: "ninja",
  },
  {
    id: "mini-museum",
    name: "迷你博物馆",
    subtitle: "展柜、编号牌和收藏证",
    description: "吸睛系列，最适合展示集齐奖励和实体证书。",
    price: 78,
    image: "linear-gradient(135deg, #f7ead4, #ffd43b 44%, #7d5cff)",
    releaseLabel: "吸睛系列",
    openingLimit: 8,
    perOrderCap: 6,
    rewardName: "迷你博物馆编号证书礼盒",
    initials: "博物",
    stylePrefix: "museum",
  },
];

export const series: BlindBoxSeries[] = seriesSeeds.map(({ initials, stylePrefix, probabilities, ...seed }) => ({
  ...seed,
  probabilities: probabilities ?? defaultProbabilities,
}));

const coreItemStyles: ItemStyle[] = [
  {
    id: "cyber-graffiti-bear",
    seriesId: "cyber-street",
    name: "涂鸦巡逻熊",
    rarity: "basic",
    image: "GB",
    description: "喷漆外套和街头耳机，是最容易入手的基础款。",
  },
  {
    id: "cyber-street-rabbit",
    seriesId: "cyber-street",
    name: "街区跳频兔",
    rarity: "basic",
    image: "SR",
    description: "荧光鞋带和短夹克，适合作为换款心愿材料。",
  },
  {
    id: "cyber-skate-cat",
    seriesId: "cyber-street",
    name: "滑板信号猫",
    rarity: "basic",
    image: "SC",
    description: "滑板背包与金属尾饰，带有街头玩家感。",
  },
  {
    id: "cyber-pixel-fox",
    seriesId: "cyber-street",
    name: "像素夜行狐",
    rarity: "basic",
    image: "PF",
    description: "像素眼镜和透明风衣，适合组成街区图鉴。",
  },
  {
    id: "cyber-silver-mecha",
    seriesId: "cyber-street",
    name: "银装机甲",
    rarity: "advanced",
    image: "SM",
    description: "进阶款，带银色装甲和城市编号底座。",
  },
  {
    id: "cyber-neon-runner",
    seriesId: "cyber-street",
    name: "霓虹夜行者",
    rarity: "advanced",
    image: "NR",
    description: "进阶款，带可视化霓虹动线和透明配件。",
  },
  {
    id: "cyber-gold-drone",
    seriesId: "cyber-street",
    name: "金翼无人机",
    rarity: "rare",
    image: "GD",
    description: "稀有款，金属飞翼和独立展示底座。",
  },
  {
    id: "cyber-black-gold",
    seriesId: "cyber-street",
    name: "黑金限定体",
    rarity: "secret",
    image: "BG",
    description: "隐藏款，不进入普通兑换体系。",
  },
  {
    id: "sweet-marshmallow-bear",
    seriesId: "sweet-beast",
    name: "棉花糖异兽",
    rarity: "basic",
    image: "MB",
    description: "柔软糖霜色基础款，像研究所里的友好样本。",
  },
  {
    id: "sweet-soda-rabbit",
    seriesId: "sweet-beast",
    name: "汽水跳跳兔",
    rarity: "basic",
    image: "SB",
    description: "透明汽水瓶配件和弹跳耳朵。",
  },
  {
    id: "sweet-mint-cat",
    seriesId: "sweet-beast",
    name: "薄荷实验猫",
    rarity: "basic",
    image: "MC",
    description: "薄荷围脖和糖果耳机，适合展示柜陈列。",
  },
  {
    id: "sweet-cookie-fox",
    seriesId: "sweet-beast",
    name: "曲奇档案狐",
    rarity: "basic",
    image: "CF",
    description: "饼干色毛绒纹理，附样本小标签。",
  },
  {
    id: "sweet-crystal-deer",
    seriesId: "sweet-beast",
    name: "水晶鹿角兽",
    rarity: "advanced",
    image: "CD",
    description: "进阶款，半透明角饰和编号底牌。",
  },
  {
    id: "sweet-candy-dragon",
    seriesId: "sweet-beast",
    name: "糖果小龙",
    rarity: "advanced",
    image: "CDR",
    description: "进阶款，卷曲尾巴和糖粒翅膀。",
  },
  {
    id: "sweet-ruby-unicorn",
    seriesId: "sweet-beast",
    name: "红宝石独角兽",
    rarity: "rare",
    image: "RU",
    description: "稀有款，红宝石底座和限定研究编号。",
  },
  {
    id: "sweet-moon-secret",
    seriesId: "sweet-beast",
    name: "月光隐藏兔",
    rarity: "secret",
    image: "MS",
    description: "隐藏款，活动外不参与普通兑换。",
  },
];

const generatedRarities: Rarity[] = ["basic", "basic", "advanced", "rare", "secret"];

function createGeneratedStyles(seed: SeriesSeed): ItemStyle[] {
  return generatedRarities.map((rarity, index) => {
    const suffix = ["alpha", "beta", "plus", "rare", "secret"][index];
    const rarityName = {
      basic: "基础款",
      advanced: "进阶款",
      rare: "稀有款",
      secret: "隐藏款",
    }[rarity];

    return {
      id: `${seed.stylePrefix}-${suffix}`,
      seriesId: seed.id,
      name: `${seed.name}${rarityName} ${index + 1}`,
      rarity,
      image: `${seed.initials.slice(0, 2)}${index + 1}`,
      description:
        rarity === "secret"
          ? `${seed.name}的隐藏款，适合作为轮播和集齐目标展示。`
          : `${seed.name}的${rarityName}，用于展示本系列的主题造型。`,
    };
  });
}

export const itemStyles: ItemStyle[] = [
  ...coreItemStyles,
  ...seriesSeeds.filter((seed) => !["cyber-street", "sweet-beast"].includes(seed.id)).flatMap(createGeneratedStyles),
];

function stylesForSeries(seriesId: string) {
  return itemStyles.filter((style) => style.seriesId === seriesId);
}

function createInventoryForSeries(target: BlindBoxSeries, index: number): InventoryItem[] {
  const styles = stylesForSeries(target.id);
  const onlineCount = target.id === "cyber-street" ? 18 : target.id === "sweet-beast" ? 12 : 10;
  const sealedCount = target.id === "cyber-street" ? 12 : target.id === "sweet-beast" ? 10 : 8;
  const base = (index + 1) * 1000;

  return [
    ...Array.from({ length: onlineCount }, (_, itemIndex) => {
      const style = styles[itemIndex % styles.length];
      return {
        id: `inv-${target.id}-${base + itemIndex}`,
        seriesId: target.id,
        styleId: style.id,
        rarity: style.rarity,
        channel: "online" as const,
        status: "available" as const,
      };
    }),
    ...Array.from({ length: sealedCount }, (_, itemIndex) => {
      const style = styles[itemIndex % styles.length];
      return {
        id: `inv-${target.id}-${base + 500 + itemIndex}`,
        seriesId: target.id,
        styleId: style.id,
        rarity: style.rarity,
        channel: "sealed" as const,
        status: "available" as const,
      };
    }),
  ];
}

export const initialInventory: InventoryItem[] = series.flatMap(createInventoryForSeries);

const sampleCollections: CollectionItem[] = [
  {
    id: "col-basic-1",
    seriesId: "cyber-street",
    styleId: "cyber-graffiti-bear",
    rarity: "basic",
    status: "stored",
    source: "online",
    createdAt: "2026-07-10T10:00:00.000Z",
  },
  {
    id: "col-advanced-1",
    seriesId: "cyber-street",
    styleId: "cyber-silver-mecha",
    rarity: "advanced",
    status: "stored",
    source: "online",
    createdAt: "2026-07-10T10:05:00.000Z",
  },
  {
    id: "col-sweet-1",
    seriesId: "sweet-beast",
    styleId: "sweet-marshmallow-bear",
    rarity: "basic",
    status: "stored",
    source: "online",
    createdAt: "2026-07-10T10:10:00.000Z",
  },
];

export function createInitialState(): AppState {
  return {
    series,
    itemStyles,
    inventory: initialInventory,
    collections: sampleCollections,
    orders: [],
    rewardClaims: [],
    openingCounters: {
      "cyber-street": {
        basic: 5,
        advanced: 8,
      },
      "sweet-beast": {
        basic: 1,
      },
    },
    userAllowances: series.map((item) => ({ seriesId: item.id, used: 0 })),
  };
}
