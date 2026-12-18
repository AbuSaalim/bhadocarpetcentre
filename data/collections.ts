export type CollectionCategory =
  | "silk"
  | "tufted"
  | "persian"
  | "turkish"
  | "custom"
  | "shaggy"
  | "wall-to-wall"
  | "imported";

export interface CollectionItem {
  id: string;
  categoryKey: CollectionCategory;
  categoryLabel: string;
  badge: string;
  title: string;
  img: string;
  specRight: string;
  materialLabel: string;
  desc: string;
  ctaLabel: string;
  waMessage: string;
}

export const COLLECTION_CATEGORIES: { key: CollectionCategory; label: string }[] = [
  { key: "silk", label: "Kashmiri Silk Carpets" },
  { key: "persian", label: "Iranian & Persian Carpets" },
  { key: "turkish", label: "Turkish Carpets" },
  { key: "tufted", label: "Hand-Tufted Woolen Rugs" },
  { key: "shaggy", label: "Shaggy (Shaigi) Carpets" },
  { key: "custom", label: "Customized (Aada-Teda)" },
  { key: "wall-to-wall", label: "Wall-to-Wall Carpets" },
  { key: "imported", label: "Imported Carpets" },
];

export const COLLECTIONS_ITEMS: CollectionItem[] = [
  {
    id: "kashmiri-silk-medallion",
    categoryKey: "silk",
    categoryLabel: "Kashmiri Silk Carpets",
    badge: "100% Silk",
    title: "Royal Kashmiri Silk Medallion",
    img: "/assets/img/rooms/hall-living-silk.jpg",
    specRight: "Hand-Knotted",
    materialLabel: "Mulberry Silk",
    desc: "Pure mulberry hand-knotted silk carpet with traditional Mughal medallion patterns. Unrivaled luster and heirloom longevity.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Royal Kashmiri Silk Medallion",
  },
  {
    id: "modern-abstract-tufted",
    categoryKey: "tufted",
    categoryLabel: "Hand-Tufted Carpets",
    badge: "NZ Wool",
    title: "Modern Abstract Hand-Tufted Rug",
    img: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    specRight: "High Density Pile",
    materialLabel: "Pure Wool",
    desc: "Plush New Zealand virgin wool tufted by master artisans with carved dimension contours for contemporary luxury homes.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Modern Abstract Hand-Tufted Rug",
  },
  {
    id: "heritage-persian-heriz",
    categoryKey: "persian",
    categoryLabel: "Iranian & Persian Carpets",
    badge: "Heritage",
    title: "Heritage Persian Heriz Medallion",
    img: "/assets/img/rooms/hall-persian-royal.jpg",
    specRight: "Intricate Motifs",
    materialLabel: "Persian Weave",
    desc: "Timeless Iranian & Persian floral medallion design crafted with rich heritage dyes for grand living and dining rooms.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Heritage Persian Heriz Medallion",
  },
  {
    id: "bespoke-curved-aada-teda",
    categoryKey: "custom",
    categoryLabel: "Customized Carpets",
    badge: "Custom Shape",
    title: "Bespoke Curved Rug (Aada-Teda)",
    img: "/assets/img/rooms/custom-curved-lounge.jpg",
    specRight: "Irregular Fit",
    materialLabel: "Exact Dimensions",
    desc: "Custom-molded to fit curved staircases, bay corners, polygon layouts, and unconventional interior floorplans.",
    ctaLabel: "Send Plan",
    waMessage:
      "Hello Bhadohi Carpet Centre, I need a Bespoke Curved Aada-Teda Carpet",
  },
  {
    id: "plush-wall-to-wall",
    categoryKey: "wall-to-wall",
    categoryLabel: "Wall-to-Wall Carpets",
    badge: "Wall-to-Wall",
    title: "Plush Wall-to-Wall Acoustic Carpet",
    img: "/assets/img/rooms/wall-to-wall-suite.jpg",
    specRight: "Acoustic Dampening",
    materialLabel: "Full Room Cover",
    desc: "Seamless wall-to-wall luxury carpeting with plush cushioning and sound dampening for bedrooms, suites, and offices.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, I am inquiring about Wall-to-Wall Carpeting",
  },
  {
    id: "royal-turkish-damask",
    categoryKey: "turkish",
    categoryLabel: "Turkish Carpets",
    badge: "Turkish",
    title: "Royal Turkish Damask Velvet Carpet",
    img: "/assets/img/rooms/dining-persian-room.jpg",
    specRight: "Silky Velvet Touch",
    materialLabel: "Damask Weave",
    desc: "Modern royal Turkish damask weave with velvety sheen and soft underfoot feel for contemporary Thane & Mumbai homes.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Royal Turkish Damask Velvet Carpet",
  },
  {
    id: "ultra-plush-shaggy",
    categoryKey: "shaggy",
    categoryLabel: "Shaggy (Shaigi) Rugs",
    badge: "50mm Shaggy",
    title: "Ultra-Plush Modern Shaggy Rug",
    img: "/assets/img/rooms/bedroom-shaggy-cozy.jpg",
    specRight: "Cloud Soft",
    materialLabel: "Cozy Living",
    desc: "Deep-pile 50mm fluffy shaggy rug bringing warmth and cozy luxury to bedrooms and family lounges.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Ultra-Plush Modern Shaggy Rug",
  },
  {
    id: "antique-isfahan-silk-wool",
    categoryKey: "persian",
    categoryLabel: "Iranian Masterpiece",
    badge: "Silk & Wool",
    title: "Antique Isfahan Floral Silk-Wool",
    img: "/assets/img/rooms/staircase-runner-foyer.jpg",
    specRight: "Grand Floral Motifs",
    materialLabel: "Handcrafted",
    desc: "Fine silk-and-wool blend featuring classic Isfahan floral motifs with heirloom-grade hand finishing.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Antique Isfahan Floral Silk-Wool",
  },
  {
    id: "imported-geometric-designer",
    categoryKey: "imported",
    categoryLabel: "Imported Designer Carpets",
    badge: "Imported",
    title: "Imported Geometric Designer Rug",
    img: "/assets/img/rooms/office-boardroom-carpet.jpg",
    specRight: "Durable Weave",
    materialLabel: "Stain Guarded",
    desc: "Curated imported contemporary geometric rug engineered for high-traffic living halls, offices, and lounges.",
    ctaLabel: "Get Quote",
    waMessage:
      "Hello Bhadohi Carpet Centre, please send quote for Imported Geometric Designer Rug",
  },
];
