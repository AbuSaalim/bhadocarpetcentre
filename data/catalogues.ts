export interface CatalogueDesign {
  code: string;
  img: string;
}

export interface CatalogueSpecs {
  construction: string;
  material: string;
  pileHeight: string;
  gsm: string;
  sizes: string;
}

export interface CatalogueItem {
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  coverImg: string;
  specs: CatalogueSpecs;
  designs: CatalogueDesign[];
}

export const CATALOGUES: CatalogueItem[] = [
  {
    "slug": "elara",
    "name": "Elara Collection",
    "subtitle": "Architectural Marble & Natural Stone Tones",
    "description": "Inspired by classic vintage architectural marble, natural stone, and the soft elegance of sand dunes, the Elara Collection is defined by its earthy palette of ivory, terracotta, almond, and pearl tones.",
    "coverImg": "/assets/img/catalogues/elara/design-03.webp",
    "specs": {
      "construction": "Machine Made (Powerloom)",
      "material": "100% Polyester",
      "pileHeight": "10 mm (\u00b1 1 mm)",
      "gsm": "2000 GSM (\u00b1 100)",
      "sizes": "2x4, 2x5, 3x5, 4x6, 5x7, 6x9, 8x11, 9x12, 10x14 ft"
    },
    "designs": [
      {
        "code": "EL 01 | Almond",
        "img": "/assets/img/catalogues/elara/design-03.webp"
      },
      {
        "code": "EL 01 | Pearl",
        "img": "/assets/img/catalogues/elara/design-04.webp"
      },
      {
        "code": "EL 04 | Almond",
        "img": "/assets/img/catalogues/elara/design-05.webp"
      },
      {
        "code": "EL 04 | Almond | Lifestyle",
        "img": "/assets/img/catalogues/elara/design-06.webp"
      },
      {
        "code": "EL 04 | Iron",
        "img": "/assets/img/catalogues/elara/design-07.webp"
      },
      {
        "code": "EL 04 | Platinum",
        "img": "/assets/img/catalogues/elara/design-08.webp"
      },
      {
        "code": "EL 06 | Almond",
        "img": "/assets/img/catalogues/elara/design-09.webp"
      },
      {
        "code": "EL 06 | Iron",
        "img": "/assets/img/catalogues/elara/design-10.webp"
      },
      {
        "code": "EL 09 | Almond",
        "img": "/assets/img/catalogues/elara/design-11.webp"
      },
      {
        "code": "EL 09 | Iron",
        "img": "/assets/img/catalogues/elara/design-12.webp"
      },
      {
        "code": "EL 10 | Almond",
        "img": "/assets/img/catalogues/elara/design-13.webp"
      },
      {
        "code": "EL 10 | Iron",
        "img": "/assets/img/catalogues/elara/design-14.webp"
      },
      {
        "code": "EL 12 | Pearl",
        "img": "/assets/img/catalogues/elara/design-15.webp"
      },
      {
        "code": "EL 13 | Iron",
        "img": "/assets/img/catalogues/elara/design-16.webp"
      },
      {
        "code": "EL 13 | Pearl",
        "img": "/assets/img/catalogues/elara/design-17.webp"
      },
      {
        "code": "EL 14 | Almond",
        "img": "/assets/img/catalogues/elara/design-18.webp"
      },
      {
        "code": "EL 14 | Iron",
        "img": "/assets/img/catalogues/elara/design-19.webp"
      },
      {
        "code": "EL 14 | Platinum",
        "img": "/assets/img/catalogues/elara/design-20.webp"
      },
      {
        "code": "EL 15 | Iron",
        "img": "/assets/img/catalogues/elara/design-21.webp"
      },
      {
        "code": "EL 15 | Pearl",
        "img": "/assets/img/catalogues/elara/design-22.webp"
      },
      {
        "code": "EL 17 | Iron",
        "img": "/assets/img/catalogues/elara/design-23.webp"
      },
      {
        "code": "EL 17 | Platinum",
        "img": "/assets/img/catalogues/elara/design-24.webp"
      },
      {
        "code": "EL 18 | Iron",
        "img": "/assets/img/catalogues/elara/design-25.webp"
      },
      {
        "code": "EL 18 | Pearl",
        "img": "/assets/img/catalogues/elara/design-26.webp"
      },
      {
        "code": "EL 18 | Platinum",
        "img": "/assets/img/catalogues/elara/design-27.webp"
      },
      {
        "code": "EL 21 | Almond",
        "img": "/assets/img/catalogues/elara/design-28.webp"
      },
      {
        "code": "EL 21 | Iron",
        "img": "/assets/img/catalogues/elara/design-29.webp"
      },
      {
        "code": "EL 22 | Iron",
        "img": "/assets/img/catalogues/elara/design-30.webp"
      },
      {
        "code": "EL 22 | Pearl",
        "img": "/assets/img/catalogues/elara/design-31.webp"
      },
      {
        "code": "EL 22 | Platinum",
        "img": "/assets/img/catalogues/elara/design-32.webp"
      },
      {
        "code": "EL 23 | Iron",
        "img": "/assets/img/catalogues/elara/design-33.webp"
      },
      {
        "code": "EL 23 | Pearl",
        "img": "/assets/img/catalogues/elara/design-34.webp"
      },
      {
        "code": "EL 23 | Platinum",
        "img": "/assets/img/catalogues/elara/design-35.webp"
      },
      {
        "code": "EL 24 | Almond",
        "img": "/assets/img/catalogues/elara/design-36.webp"
      },
      {
        "code": "EL 24 | Almond",
        "img": "/assets/img/catalogues/elara/design-37.webp"
      },
      {
        "code": "EL 24 | Iron",
        "img": "/assets/img/catalogues/elara/design-38.webp"
      },
      {
        "code": "EL 24 | Pearl",
        "img": "/assets/img/catalogues/elara/design-39.webp"
      },
      {
        "code": "EL 24 | Platinum",
        "img": "/assets/img/catalogues/elara/design-40.webp"
      },
      {
        "code": "EL 25 | Pearl",
        "img": "/assets/img/catalogues/elara/design-41.webp"
      },
      {
        "code": "EL 25 | Platinum",
        "img": "/assets/img/catalogues/elara/design-42.webp"
      },
      {
        "code": "EL 26 | Pearl",
        "img": "/assets/img/catalogues/elara/design-43.webp"
      },
      {
        "code": "EL 26 | Almond",
        "img": "/assets/img/catalogues/elara/design-44.webp"
      },
      {
        "code": "EL 26 | Iron",
        "img": "/assets/img/catalogues/elara/design-45.webp"
      },
      {
        "code": "EL 27 | Almond",
        "img": "/assets/img/catalogues/elara/design-46.webp"
      },
      {
        "code": "EL 27 | Iron",
        "img": "/assets/img/catalogues/elara/design-47.webp"
      },
      {
        "code": "EL 27 | Pearl",
        "img": "/assets/img/catalogues/elara/design-48.webp"
      },
      {
        "code": "EL 29 | Almond",
        "img": "/assets/img/catalogues/elara/design-49.webp"
      },
      {
        "code": "EL 29 | Platinum",
        "img": "/assets/img/catalogues/elara/design-50.webp"
      },
      {
        "code": "EL 30 | Multi",
        "img": "/assets/img/catalogues/elara/design-51.webp"
      },
      {
        "code": "EL 31 | Almond",
        "img": "/assets/img/catalogues/elara/design-52.webp"
      },
      {
        "code": "EL 31 | Platinum",
        "img": "/assets/img/catalogues/elara/design-53.webp"
      },
      {
        "code": "EL 32 | Almond",
        "img": "/assets/img/catalogues/elara/design-54.webp"
      },
      {
        "code": "EL 32 | Iron",
        "img": "/assets/img/catalogues/elara/design-55.webp"
      },
      {
        "code": "EL 32 | Pearl",
        "img": "/assets/img/catalogues/elara/design-56.webp"
      },
      {
        "code": "EL 33 | Almond",
        "img": "/assets/img/catalogues/elara/design-57.webp"
      },
      {
        "code": "EL 33 | Pearl",
        "img": "/assets/img/catalogues/elara/design-58.webp"
      },
      {
        "code": "EL 34 | Almond",
        "img": "/assets/img/catalogues/elara/design-59.webp"
      },
      {
        "code": "EL 34 | Platinum",
        "img": "/assets/img/catalogues/elara/design-60.webp"
      },
      {
        "code": "EL 35 | Almond",
        "img": "/assets/img/catalogues/elara/design-61.webp"
      },
      {
        "code": "EL 35 | Pista",
        "img": "/assets/img/catalogues/elara/design-62.webp"
      },
      {
        "code": "EL 35 | Platinum",
        "img": "/assets/img/catalogues/elara/design-63.webp"
      },
      {
        "code": "EL 36 | Pearl",
        "img": "/assets/img/catalogues/elara/design-64.webp"
      },
      {
        "code": "EL 36 | Pista",
        "img": "/assets/img/catalogues/elara/design-65.webp"
      },
      {
        "code": "EL 36 | Platinum",
        "img": "/assets/img/catalogues/elara/design-66.webp"
      },
      {
        "code": "EL 37 | Pearl",
        "img": "/assets/img/catalogues/elara/design-67.webp"
      },
      {
        "code": "EL 37 | Platinum",
        "img": "/assets/img/catalogues/elara/design-68.webp"
      },
      {
        "code": "EL 38 | Almond",
        "img": "/assets/img/catalogues/elara/design-69.webp"
      },
      {
        "code": "EL 38 | Pearl",
        "img": "/assets/img/catalogues/elara/design-70.webp"
      },
      {
        "code": "EL 39 | Almond",
        "img": "/assets/img/catalogues/elara/design-71.webp"
      },
      {
        "code": "Address \u2014 Bhadohi Carpets",
        "img": "/assets/img/catalogues/elara/design-72.webp"
      }
    ]
  },
  {
    "slug": "mogul",
    "name": "Mogul Collection",
    "subtitle": "Mogul-Inspired Royal Powerloom Carpets",
    "description": "A stunning fusion of royal Mughal opulence and modern craftsmanship. Engineered for grand living rooms, drawing halls, and luxury suites with rich traditional medallions and lifestyle finishes.",
    "coverImg": "/assets/img/catalogues/mogul/design-03.webp",
    "specs": {
      "construction": "Machine Made (Powerloom)",
      "material": "100% Polyester",
      "pileHeight": "10 mm",
      "gsm": "2000 GSM",
      "sizes": "2x4, 2x5, 3x5, 4x6, 5x7, 6x9, 8x11, 9x12, 10x14, 12x15, 12x18 ft & Round 4x4, 6x6 ft"
    },
    "designs": [
      {
        "code": "TM 27 \u2014 Navy",
        "img": "/assets/img/catalogues/mogul/design-03.webp"
      },
      {
        "code": "TM 27 \u2014 Red",
        "img": "/assets/img/catalogues/mogul/design-04.webp"
      },
      {
        "code": "TM 27 Red Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-05.webp"
      },
      {
        "code": "TM 28 \u2014 Gold",
        "img": "/assets/img/catalogues/mogul/design-06.webp"
      },
      {
        "code": "TM 28 Gold Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-07.webp"
      },
      {
        "code": "TM 28 \u2014 Navy White",
        "img": "/assets/img/catalogues/mogul/design-08.webp"
      },
      {
        "code": "TM 28 \u2014 Turquoise",
        "img": "/assets/img/catalogues/mogul/design-09.webp"
      },
      {
        "code": "TM 28 \u2014 Silver",
        "img": "/assets/img/catalogues/mogul/design-10.webp"
      },
      {
        "code": "TM 28 Silver Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-11.webp"
      },
      {
        "code": "TM 33 \u2014 Aqua Beige",
        "img": "/assets/img/catalogues/mogul/design-12.webp"
      },
      {
        "code": "TM 33 \u2014 Beige Gold",
        "img": "/assets/img/catalogues/mogul/design-13.webp"
      },
      {
        "code": "TM 33 \u2014 Gold Navy",
        "img": "/assets/img/catalogues/mogul/design-14.webp"
      },
      {
        "code": "TM 33 Gold Navy Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-15.webp"
      },
      {
        "code": "TM 34 \u2014 Brown Aqua",
        "img": "/assets/img/catalogues/mogul/design-16.webp"
      },
      {
        "code": "TM 34 \u2014 Navy White",
        "img": "/assets/img/catalogues/mogul/design-17.webp"
      },
      {
        "code": "TM 34 \u2014 Red Navy",
        "img": "/assets/img/catalogues/mogul/design-18.webp"
      },
      {
        "code": "TM 34 Red Navy Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-19.webp"
      },
      {
        "code": "TM 34 \u2014 White",
        "img": "/assets/img/catalogues/mogul/design-20.webp"
      },
      {
        "code": "TM 34 White Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-21.webp"
      },
      {
        "code": "TM 34 \u2014 White Aqua",
        "img": "/assets/img/catalogues/mogul/design-22.webp"
      },
      {
        "code": "TM 34 \u2014 White Gold",
        "img": "/assets/img/catalogues/mogul/design-23.webp"
      },
      {
        "code": "TM 34 \u2014 White Green",
        "img": "/assets/img/catalogues/mogul/design-24.webp"
      },
      {
        "code": "TM 34 \u2014 White Red",
        "img": "/assets/img/catalogues/mogul/design-25.webp"
      },
      {
        "code": "TM 36 \u2014 Ivory",
        "img": "/assets/img/catalogues/mogul/design-26.webp"
      },
      {
        "code": "TM 36 \u2014 Red",
        "img": "/assets/img/catalogues/mogul/design-27.webp"
      },
      {
        "code": "TM 36 \u2014 Turquoise",
        "img": "/assets/img/catalogues/mogul/design-28.webp"
      },
      {
        "code": "TM 41 \u2014 Aqua Gold",
        "img": "/assets/img/catalogues/mogul/design-29.webp"
      },
      {
        "code": "TM 41 \u2014 Navy Red",
        "img": "/assets/img/catalogues/mogul/design-30.webp"
      },
      {
        "code": "TM 41 \u2014 Red Green",
        "img": "/assets/img/catalogues/mogul/design-31.webp"
      },
      {
        "code": "TM 41 \u2014 Red Navy",
        "img": "/assets/img/catalogues/mogul/design-32.webp"
      },
      {
        "code": "TM 41 Red Navy Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-33.webp"
      },
      {
        "code": "TM 42 \u2014 Aqua brown",
        "img": "/assets/img/catalogues/mogul/design-34.webp"
      },
      {
        "code": "TM 42 \u2014 Red Navy",
        "img": "/assets/img/catalogues/mogul/design-35.webp"
      },
      {
        "code": "TM 42 Red Navy Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-36.webp"
      },
      {
        "code": "TM 42 \u2014 White",
        "img": "/assets/img/catalogues/mogul/design-37.webp"
      },
      {
        "code": "TM 47 \u2014 Beige Red",
        "img": "/assets/img/catalogues/mogul/design-38.webp"
      },
      {
        "code": "TM 47 \u2014 Blue Gold",
        "img": "/assets/img/catalogues/mogul/design-39.webp"
      },
      {
        "code": "TM 47 \u2014 Red Ivory",
        "img": "/assets/img/catalogues/mogul/design-40.webp"
      },
      {
        "code": "TM 47 Red Ivory Lifestyle",
        "img": "/assets/img/catalogues/mogul/design-41.webp"
      },
      {
        "code": "TM 49 \u2014 Brown Aqua",
        "img": "/assets/img/catalogues/mogul/design-42.webp"
      },
      {
        "code": "TM 49 \u2014 Ivory",
        "img": "/assets/img/catalogues/mogul/design-43.webp"
      },
      {
        "code": "TM 49 \u2014 Red Navy",
        "img": "/assets/img/catalogues/mogul/design-44.webp"
      },
      {
        "code": "Address \u2014 Bhadohi Carpets",
        "img": "/assets/img/catalogues/mogul/design-45.webp"
      }
    ]
  },
  {
    "slug": "royal",
    "name": "Royal Collection",
    "subtitle": "Regal Medallions & Timeless Heritage Motifs",
    "description": "Classic palatial patterns in deep burgundy, royal gold, charcoal black, and muted slate grey\u2014crafted to anchor formal living halls and dining spaces.",
    "coverImg": "/assets/img/catalogues/royal/design-02.webp",
    "specs": {
      "construction": "Machine Made (Powerloom)",
      "material": "Premium Polyester / Polypropylene Blend",
      "pileHeight": "10\u201312 mm",
      "gsm": "2000+ GSM",
      "sizes": "Standard & Custom Room Sizes Available"
    },
    "designs": [
      {
        "code": "MAC-9 BURGUNDY",
        "img": "/assets/img/catalogues/royal/design-02.webp"
      },
      {
        "code": "MAC-9 GOLD",
        "img": "/assets/img/catalogues/royal/design-03.webp"
      },
      {
        "code": "MAC-9 GREY",
        "img": "/assets/img/catalogues/royal/design-04.webp"
      },
      {
        "code": "MAC-9 BLACK",
        "img": "/assets/img/catalogues/royal/design-05.webp"
      },
      {
        "code": "MAC-9 GREEN",
        "img": "/assets/img/catalogues/royal/design-06.webp"
      },
      {
        "code": "MAC-9 CREAM",
        "img": "/assets/img/catalogues/royal/design-07.webp"
      },
      {
        "code": "MAC-9 GREEN",
        "img": "/assets/img/catalogues/royal/design-08.webp"
      },
      {
        "code": "MAC-9 MDBLUE",
        "img": "/assets/img/catalogues/royal/design-09.webp"
      },
      {
        "code": "MAC-9 NAVY",
        "img": "/assets/img/catalogues/royal/design-10.webp"
      },
      {
        "code": "MAC-9 RED",
        "img": "/assets/img/catalogues/royal/design-11.webp"
      },
      {
        "code": "MAC-9 RUST",
        "img": "/assets/img/catalogues/royal/design-12.webp"
      },
      {
        "code": "MAC-11 BURGUNDY",
        "img": "/assets/img/catalogues/royal/design-13.webp"
      },
      {
        "code": "MAC-11 GOLD",
        "img": "/assets/img/catalogues/royal/design-14.webp"
      },
      {
        "code": "MAC-11 GREY",
        "img": "/assets/img/catalogues/royal/design-15.webp"
      },
      {
        "code": "MAC-11 MDBLUE",
        "img": "/assets/img/catalogues/royal/design-16.webp"
      },
      {
        "code": "MAC-11 CREAM",
        "img": "/assets/img/catalogues/royal/design-17.webp"
      },
      {
        "code": "MAC-11 GREEN",
        "img": "/assets/img/catalogues/royal/design-18.webp"
      },
      {
        "code": "MAC-11 PINK",
        "img": "/assets/img/catalogues/royal/design-19.webp"
      },
      {
        "code": "MAC-11 RED",
        "img": "/assets/img/catalogues/royal/design-20.webp"
      },
      {
        "code": "MAC-11 RUST",
        "img": "/assets/img/catalogues/royal/design-21.webp"
      },
      {
        "code": "MAC-13 GREEN",
        "img": "/assets/img/catalogues/royal/design-22.webp"
      },
      {
        "code": "MAC-13 BURGUNDY",
        "img": "/assets/img/catalogues/royal/design-23.webp"
      },
      {
        "code": "MAC-13 GOLD",
        "img": "/assets/img/catalogues/royal/design-24.webp"
      },
      {
        "code": "MAC-13 GREY",
        "img": "/assets/img/catalogues/royal/design-25.webp"
      },
      {
        "code": "MAC-13 BLACK",
        "img": "/assets/img/catalogues/royal/design-26.webp"
      },
      {
        "code": "MAC-13 CREAM",
        "img": "/assets/img/catalogues/royal/design-27.webp"
      },
      {
        "code": "MAC-13 GOLD",
        "img": "/assets/img/catalogues/royal/design-28.webp"
      },
      {
        "code": "MAC-13 MDBLUE",
        "img": "/assets/img/catalogues/royal/design-29.webp"
      },
      {
        "code": "MAC-13 NAVY",
        "img": "/assets/img/catalogues/royal/design-30.webp"
      },
      {
        "code": "MAC-13 RED",
        "img": "/assets/img/catalogues/royal/design-31.webp"
      },
      {
        "code": "MAC-13 RUST",
        "img": "/assets/img/catalogues/royal/design-32.webp"
      },
      {
        "code": "MAC-23 GREEN",
        "img": "/assets/img/catalogues/royal/design-33.webp"
      },
      {
        "code": "MAC-23 GREY",
        "img": "/assets/img/catalogues/royal/design-34.webp"
      },
      {
        "code": "MAC-23 MDBLUE",
        "img": "/assets/img/catalogues/royal/design-35.webp"
      },
      {
        "code": "MAC-23 NAVY",
        "img": "/assets/img/catalogues/royal/design-36.webp"
      },
      {
        "code": "MAC-23 BLACK",
        "img": "/assets/img/catalogues/royal/design-37.webp"
      },
      {
        "code": "MAC-23 BURGUNDY",
        "img": "/assets/img/catalogues/royal/design-38.webp"
      },
      {
        "code": "MAC-23 CREAM",
        "img": "/assets/img/catalogues/royal/design-39.webp"
      },
      {
        "code": "MAC-23 GOLD",
        "img": "/assets/img/catalogues/royal/design-40.webp"
      },
      {
        "code": "MAC-23 NAVY-RUST",
        "img": "/assets/img/catalogues/royal/design-41.webp"
      },
      {
        "code": "MAC-23 PINK",
        "img": "/assets/img/catalogues/royal/design-42.webp"
      },
      {
        "code": "MAC-23 RED",
        "img": "/assets/img/catalogues/royal/design-43.webp"
      },
      {
        "code": "MAC-23 RUST",
        "img": "/assets/img/catalogues/royal/design-44.webp"
      }
    ]
  },
  {
    "slug": "vintage",
    "name": "Vintage Collection",
    "subtitle": "Distressed Heirloom & Antique-Wash Rugs",
    "description": "Timeless antique-washed designs blending classic Persian medallions with subtle contemporary distressing for effortless modern interiors.",
    "coverImg": "/assets/img/catalogues/vintage/design-02.webp",
    "specs": {
      "construction": "Machine Made (Powerloom)",
      "material": "Soft-Touch Polyester",
      "pileHeight": "9\u201310 mm",
      "gsm": "1900\u20132000 GSM",
      "sizes": "Standard & Living Room Sizes Available"
    },
    "designs": [
      {
        "code": "IRS-162C",
        "img": "/assets/img/catalogues/vintage/design-02.webp"
      },
      {
        "code": "IRS-168B",
        "img": "/assets/img/catalogues/vintage/design-03.webp"
      },
      {
        "code": "IRS-177",
        "img": "/assets/img/catalogues/vintage/design-04.webp"
      },
      {
        "code": "IRS-606",
        "img": "/assets/img/catalogues/vintage/design-05.webp"
      },
      {
        "code": "IRS-149A",
        "img": "/assets/img/catalogues/vintage/design-06.webp"
      },
      {
        "code": "IRS-118",
        "img": "/assets/img/catalogues/vintage/design-07.webp"
      },
      {
        "code": "IRS-130",
        "img": "/assets/img/catalogues/vintage/design-08.webp"
      },
      {
        "code": "IRS-131",
        "img": "/assets/img/catalogues/vintage/design-09.webp"
      },
      {
        "code": "IRS-149D",
        "img": "/assets/img/catalogues/vintage/design-10.webp"
      },
      {
        "code": "IRS-149E",
        "img": "/assets/img/catalogues/vintage/design-11.webp"
      },
      {
        "code": "IRS-215",
        "img": "/assets/img/catalogues/vintage/design-12.webp"
      },
      {
        "code": "IRS-602",
        "img": "/assets/img/catalogues/vintage/design-13.webp"
      },
      {
        "code": "IRS-158A",
        "img": "/assets/img/catalogues/vintage/design-14.webp"
      },
      {
        "code": "IRS-200",
        "img": "/assets/img/catalogues/vintage/design-15.webp"
      },
      {
        "code": "IRS-79B",
        "img": "/assets/img/catalogues/vintage/design-16.webp"
      },
      {
        "code": "IRS-84B",
        "img": "/assets/img/catalogues/vintage/design-17.webp"
      },
      {
        "code": "IRS-85C",
        "img": "/assets/img/catalogues/vintage/design-18.webp"
      },
      {
        "code": "IRS-93D",
        "img": "/assets/img/catalogues/vintage/design-19.webp"
      },
      {
        "code": "IRS-104B",
        "img": "/assets/img/catalogues/vintage/design-20.webp"
      },
      {
        "code": "IRS-203",
        "img": "/assets/img/catalogues/vintage/design-21.webp"
      },
      {
        "code": "IRS-213",
        "img": "/assets/img/catalogues/vintage/design-22.webp"
      },
      {
        "code": "IRS-611",
        "img": "/assets/img/catalogues/vintage/design-23.webp"
      },
      {
        "code": "IRS-122",
        "img": "/assets/img/catalogues/vintage/design-24.webp"
      },
      {
        "code": "IRS-129",
        "img": "/assets/img/catalogues/vintage/design-25.webp"
      },
      {
        "code": "IRS-132",
        "img": "/assets/img/catalogues/vintage/design-26.webp"
      },
      {
        "code": "IRS-214",
        "img": "/assets/img/catalogues/vintage/design-27.webp"
      },
      {
        "code": "IRS-617",
        "img": "/assets/img/catalogues/vintage/design-28.webp"
      },
      {
        "code": "IRS-123B",
        "img": "/assets/img/catalogues/vintage/design-29.webp"
      },
      {
        "code": "IRS-127A",
        "img": "/assets/img/catalogues/vintage/design-30.webp"
      },
      {
        "code": "IRS-133",
        "img": "/assets/img/catalogues/vintage/design-31.webp"
      },
      {
        "code": "IRS-221",
        "img": "/assets/img/catalogues/vintage/design-32.webp"
      },
      {
        "code": "IRS-603",
        "img": "/assets/img/catalogues/vintage/design-33.webp"
      },
      {
        "code": "IRS-105C",
        "img": "/assets/img/catalogues/vintage/design-34.webp"
      },
      {
        "code": "IRS-178AUS",
        "img": "/assets/img/catalogues/vintage/design-35.webp"
      },
      {
        "code": "IRS-201",
        "img": "/assets/img/catalogues/vintage/design-36.webp"
      },
      {
        "code": "IRS-607",
        "img": "/assets/img/catalogues/vintage/design-37.webp"
      }
    ]
  },
  {
    "slug": "sparkle-modern",
    "name": "Sparkle Modern",
    "subtitle": "Contemporary Luster & Abstract Designer Rugs",
    "description": "Sleek modern abstracts, fluid waves, and subtle metallic-sheen textures tailored for contemporary apartments, lounges, and master bedrooms.",
    "coverImg": "/assets/img/catalogues/sparkle-modern/design-02.webp",
    "specs": {
      "construction": "Machine Made (Powerloom)",
      "material": "High-Luster Polyester",
      "pileHeight": "10\u201312 mm",
      "gsm": "2000 GSM",
      "sizes": "Standard & Bedroom Sizes Available"
    },
    "designs": [
      {
        "code": "IRS-608",
        "img": "/assets/img/catalogues/sparkle-modern/design-02.webp"
      },
      {
        "code": "IRS-87",
        "img": "/assets/img/catalogues/sparkle-modern/design-03.webp"
      },
      {
        "code": "IRS-160A",
        "img": "/assets/img/catalogues/sparkle-modern/design-04.webp"
      },
      {
        "code": "IRS-167",
        "img": "/assets/img/catalogues/sparkle-modern/design-05.webp"
      },
      {
        "code": "IRS-181A",
        "img": "/assets/img/catalogues/sparkle-modern/design-06.webp"
      },
      {
        "code": "IRS-94A",
        "img": "/assets/img/catalogues/sparkle-modern/design-07.webp"
      },
      {
        "code": "IRS-124B",
        "img": "/assets/img/catalogues/sparkle-modern/design-08.webp"
      },
      {
        "code": "IRS-125A",
        "img": "/assets/img/catalogues/sparkle-modern/design-09.webp"
      },
      {
        "code": "IRS-601",
        "img": "/assets/img/catalogues/sparkle-modern/design-10.webp"
      },
      {
        "code": "IRS-74",
        "img": "/assets/img/catalogues/sparkle-modern/design-11.webp"
      },
      {
        "code": "IRS-75",
        "img": "/assets/img/catalogues/sparkle-modern/design-12.webp"
      },
      {
        "code": "IRS-78A",
        "img": "/assets/img/catalogues/sparkle-modern/design-13.webp"
      },
      {
        "code": "IRS-180B",
        "img": "/assets/img/catalogues/sparkle-modern/design-14.webp"
      },
      {
        "code": "IRS-91",
        "img": "/assets/img/catalogues/sparkle-modern/design-15.webp"
      },
      {
        "code": "IRS-137",
        "img": "/assets/img/catalogues/sparkle-modern/design-16.webp"
      },
      {
        "code": "IRS-138A",
        "img": "/assets/img/catalogues/sparkle-modern/design-17.webp"
      },
      {
        "code": "IRS-182B",
        "img": "/assets/img/catalogues/sparkle-modern/design-18.webp"
      },
      {
        "code": "IRS-110C",
        "img": "/assets/img/catalogues/sparkle-modern/design-19.webp"
      },
      {
        "code": "IRS-600",
        "img": "/assets/img/catalogues/sparkle-modern/design-20.webp"
      },
      {
        "code": "IRS-95A",
        "img": "/assets/img/catalogues/sparkle-modern/design-21.webp"
      },
      {
        "code": "IRS-121A",
        "img": "/assets/img/catalogues/sparkle-modern/design-22.webp"
      },
      {
        "code": "IRS-128A",
        "img": "/assets/img/catalogues/sparkle-modern/design-23.webp"
      },
      {
        "code": "IRS-175C",
        "img": "/assets/img/catalogues/sparkle-modern/design-24.webp"
      },
      {
        "code": "IRS-134A",
        "img": "/assets/img/catalogues/sparkle-modern/design-25.webp"
      },
      {
        "code": "IRS-609",
        "img": "/assets/img/catalogues/sparkle-modern/design-26.webp"
      },
      {
        "code": "IRS-135A",
        "img": "/assets/img/catalogues/sparkle-modern/design-27.webp"
      },
      {
        "code": "IRS-616",
        "img": "/assets/img/catalogues/sparkle-modern/design-28.webp"
      },
      {
        "code": "IRS-170",
        "img": "/assets/img/catalogues/sparkle-modern/design-29.webp"
      },
      {
        "code": "IRS-172",
        "img": "/assets/img/catalogues/sparkle-modern/design-30.webp"
      },
      {
        "code": "IRS-173",
        "img": "/assets/img/catalogues/sparkle-modern/design-31.webp"
      },
      {
        "code": "IRS-174B",
        "img": "/assets/img/catalogues/sparkle-modern/design-32.webp"
      }
    ]
  },
  {
    "slug": "fade-modern",
    "name": "Fade Modern",
    "subtitle": "Minimalist Gradient & Ombre Textures",
    "description": "Soft faded gradients, muted architectural textures, and calm neutral palettes designed for minimalist luxury homes and offices.",
    "coverImg": "/assets/img/catalogues/fade-modern/design-02.webp",
    "specs": {
      "construction": "Machine Made (Powerloom)",
      "material": "Soft-Touch Polyester",
      "pileHeight": "10 mm",
      "gsm": "2000 GSM",
      "sizes": "Standard & Custom Sizes Available"
    },
    "designs": [
      {
        "code": "IRS-114",
        "img": "/assets/img/catalogues/fade-modern/design-02.webp"
      },
      {
        "code": "IRS-218",
        "img": "/assets/img/catalogues/fade-modern/design-03.webp"
      },
      {
        "code": "IRS-114B",
        "img": "/assets/img/catalogues/fade-modern/design-04.webp"
      },
      {
        "code": "IRS-10D",
        "img": "/assets/img/catalogues/fade-modern/design-05.webp"
      },
      {
        "code": "IRS-10E",
        "img": "/assets/img/catalogues/fade-modern/design-06.webp"
      },
      {
        "code": "IRS-220",
        "img": "/assets/img/catalogues/fade-modern/design-07.webp"
      },
      {
        "code": "IRS-17D",
        "img": "/assets/img/catalogues/fade-modern/design-08.webp"
      },
      {
        "code": "IRS-17E",
        "img": "/assets/img/catalogues/fade-modern/design-09.webp"
      },
      {
        "code": "IRS-19D",
        "img": "/assets/img/catalogues/fade-modern/design-10.webp"
      },
      {
        "code": "IRS-19E",
        "img": "/assets/img/catalogues/fade-modern/design-11.webp"
      },
      {
        "code": "IRS-219",
        "img": "/assets/img/catalogues/fade-modern/design-12.webp"
      },
      {
        "code": "IRS-98",
        "img": "/assets/img/catalogues/fade-modern/design-13.webp"
      },
      {
        "code": "IRS-98A",
        "img": "/assets/img/catalogues/fade-modern/design-14.webp"
      },
      {
        "code": "IRS-211",
        "img": "/assets/img/catalogues/fade-modern/design-15.webp"
      },
      {
        "code": "IRS-100A",
        "img": "/assets/img/catalogues/fade-modern/design-16.webp"
      },
      {
        "code": "IRS-212",
        "img": "/assets/img/catalogues/fade-modern/design-17.webp"
      },
      {
        "code": "IRS-101A",
        "img": "/assets/img/catalogues/fade-modern/design-18.webp"
      },
      {
        "code": "IRS-216",
        "img": "/assets/img/catalogues/fade-modern/design-19.webp"
      },
      {
        "code": "IRS-102A",
        "img": "/assets/img/catalogues/fade-modern/design-20.webp"
      },
      {
        "code": "IRS-115",
        "img": "/assets/img/catalogues/fade-modern/design-21.webp"
      }
    ]
  }
];
