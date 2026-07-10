import type { AppState, BlindBoxSeries, CollectionItem, InventoryItem, ItemStyle } from "./types";

export const series: BlindBoxSeries[] = [
  {
    id: "cyber-street",
    name: "赛博街头系列",
    subtitle: "霓虹、机甲与涂鸦的城市潮玩",
    description: "面向潮流玩家的主推系列，支持未拆封购买和线上开盒收藏。",
    price: 69,
    image: "linear-gradient(135deg, #1f2937, #37aea7 48%, #ffdf5d)",
    releaseLabel: "本周热卖",
    openingLimit: 10,
    perOrderCap: 8,
    rewardName: "赛博街头收藏礼盒",
    probabilities: {
      basic: 70,
      advanced: 20,
      rare: 9,
      secret: 1,
    },
  },
  {
    id: "sweet-beast",
    name: "甜酷异兽系列",
    subtitle: "柔软色彩和怪趣造型的反差收藏",
    description: "更适合移动端轻量开盒的趣味系列，集齐可领取限定编号卡。",
    price: 59,
    image: "linear-gradient(135deg, #fff3a8, #ff8a7a 48%, #2c6e91)",
    releaseLabel: "新品发售",
    openingLimit: 6,
    perOrderCap: 6,
    rewardName: "甜酷异兽编号收藏卡",
    probabilities: {
      basic: 72,
      advanced: 19,
      rare: 8,
      secret: 1,
    },
  },
];

export const itemStyles: ItemStyle[] = [
  {
    id: "cyber-graffiti-bear",
    seriesId: "cyber-street",
    name: "涂鸦熊",
    rarity: "basic",
    image: "CB",
    description: "喷漆外套和街头耳机，是最容易入手的基础款。",
  },
  {
    id: "cyber-street-rabbit",
    seriesId: "cyber-street",
    name: "街头兔",
    rarity: "basic",
    image: "SR",
    description: "荧光鞋带和短夹克，适合作为换款心愿。",
  },
  {
    id: "cyber-skate-cat",
    seriesId: "cyber-street",
    name: "滑板猫",
    rarity: "basic",
    image: "SC",
    description: "滑板背包与金属尾饰。",
  },
  {
    id: "cyber-pixel-fox",
    seriesId: "cyber-street",
    name: "像素狐",
    rarity: "basic",
    image: "PF",
    description: "像素眼镜和透明风衣。",
  },
  {
    id: "cyber-silver-mecha",
    seriesId: "cyber-street",
    name: "银色机甲",
    rarity: "advanced",
    image: "SM",
    description: "进阶款，带银色装甲和城市编号。",
  },
  {
    id: "cyber-neon-runner",
    seriesId: "cyber-street",
    name: "霓虹夜行者",
    rarity: "advanced",
    image: "NR",
    description: "进阶款，带可视化霓虹动线。",
  },
  {
    id: "cyber-gold-drone",
    seriesId: "cyber-street",
    name: "金翼无人机",
    rarity: "rare",
    image: "GD",
    description: "稀有款，金属飞翼和独立底座。",
  },
  {
    id: "cyber-black-gold",
    seriesId: "cyber-street",
    name: "黑金限定",
    rarity: "secret",
    image: "BG",
    description: "隐藏款，不进入普通兑换体系。",
  },
  {
    id: "sweet-marshmallow-bear",
    seriesId: "sweet-beast",
    name: "棉花熊",
    rarity: "basic",
    image: "MB",
    description: "柔软糖霜色基础款。",
  },
  {
    id: "sweet-soda-rabbit",
    seriesId: "sweet-beast",
    name: "汽水兔",
    rarity: "basic",
    image: "SB",
    description: "透明汽水瓶配件。",
  },
  {
    id: "sweet-mint-cat",
    seriesId: "sweet-beast",
    name: "薄荷猫",
    rarity: "basic",
    image: "MC",
    description: "薄荷围巾和糖果耳机。",
  },
  {
    id: "sweet-cookie-fox",
    seriesId: "sweet-beast",
    name: "曲奇狐",
    rarity: "basic",
    image: "CF",
    description: "饼干色毛绒纹理。",
  },
  {
    id: "sweet-crystal-deer",
    seriesId: "sweet-beast",
    name: "水晶鹿",
    rarity: "advanced",
    image: "CD",
    description: "进阶款，半透明角饰。",
  },
  {
    id: "sweet-candy-dragon",
    seriesId: "sweet-beast",
    name: "糖果龙",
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
    description: "稀有款，红宝石底座。",
  },
  {
    id: "sweet-moon-secret",
    seriesId: "sweet-beast",
    name: "月光隐藏兽",
    rarity: "secret",
    image: "MS",
    description: "隐藏款，活动外不参与兑换。",
  },
];

const inventorySeeds: Array<[string, string, number, number]> = [
  ["cyber-street", "online", 18, 1],
  ["cyber-street", "sealed", 12, 101],
  ["sweet-beast", "online", 12, 201],
  ["sweet-beast", "sealed", 10, 301],
];

function stylesForSeries(seriesId: string) {
  return itemStyles.filter((style) => style.seriesId === seriesId);
}

function createInventoryFor(seed: [string, string, number, number]): InventoryItem[] {
  const [seriesId, channel, count, start] = seed;
  const styles = stylesForSeries(seriesId);
  return Array.from({ length: count }, (_, index) => {
    const style = styles[index % styles.length];
    return {
      id: `inv-${seriesId}-${start + index}`,
      seriesId,
      styleId: style.id,
      rarity: style.rarity,
      channel: channel as "online" | "sealed",
      status: "available",
    };
  });
}

export const initialInventory: InventoryItem[] = inventorySeeds.flatMap(createInventoryFor);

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
    userAllowances: [
      { seriesId: "cyber-street", used: 0 },
      { seriesId: "sweet-beast", used: 0 },
    ],
  };
}
