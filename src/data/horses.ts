import type { ImageName } from "./images";

export type HorseKey = "bong" | "bo" | "bin" | "bolai" | "bi" | "bisam" | "bun" | "bao";

/** What a visitor can filter the herd by. Labels live in horses.filters.* */
export type HorsePurpose = "beginner" | "family" | "experienced" | "wagon" | "photo";

export type Horse = {
  key: HorseKey;
  /** Proper name, shown as-is in every language (Bi and Bí, Bơ and Bo are different horses). */
  name: string;
  /** Coat colors for the portrait panel: gradient start/end and the mane tone. */
  coat: { from: string; to: string; mane: string };
  /** Text color that reads well on the coat. */
  ink: "light" | "dark";
  heightCm: number;
  weightKg: number;
  /** Heaviest rider the horse carries, in kg. */
  maxRiderKg: number;
  born: number;
  sex: "mare" | "gelding";
  source: "bavan" | "vifarm";
  purposes: readonly HorsePurpose[];
  /** The ranch mascot gets her own spotlight. */
  mascot?: boolean;
  /** A real photo. Until one exists the card shows a coat-colored portrait panel. */
  image?: ImageName;
  /** Where the subject sits in the photo (CSS object-position), used when a card crops it to fit. */
  focus?: string;
};

/** Profiles supplied by the ranch. Written copy lives in messages/<locale>/horses.json. */
export const horses: readonly Horse[] = [
  {
    key: "bong",
    name: "Bông",
    coat: { from: "#f6edd9", to: "#e4d3b0", mane: "#efe2bf" },
    ink: "dark",
    heightCm: 147,
    weightKg: 425,
    maxRiderKg: 64,
    born: 2019,
    sex: "mare",
    source: "bavan",
    purposes: ["beginner", "family", "photo"],
    mascot: true,
    image: "horse-bong",
    focus: "45% 50%",
  },
  {
    key: "bo",
    name: "Bơ",
    coat: { from: "#e3e0d8", to: "#c4bfb3", mane: "#f1ead8" },
    ink: "dark",
    heightCm: 148,
    weightKg: 430,
    maxRiderKg: 68,
    born: 2013,
    sex: "gelding",
    source: "bavan",
    purposes: ["beginner", "family"],
    image: "horse-bo",
    focus: "30% 50%",
  },
  {
    key: "bin",
    name: "Bin",
    coat: { from: "#a05a34", to: "#6e3720", mane: "#17110d" },
    ink: "light",
    heightCm: 149,
    weightKg: 435,
    maxRiderKg: 68,
    born: 2021,
    sex: "gelding",
    source: "bavan",
    purposes: ["experienced", "photo"],
    image: "horse-bin",
    focus: "30% 50%",
  },
  {
    key: "bolai",
    name: "Bo",
    coat: { from: "#b3552a", to: "#7e3216", mane: "#a34a22" },
    ink: "light",
    heightCm: 152,
    weightKg: 450,
    maxRiderKg: 76,
    born: 2017,
    sex: "gelding",
    source: "bavan",
    purposes: ["wagon", "photo"],
    image: "horse-bolai",
    focus: "35% 50%",
  },
  {
    key: "bi",
    name: "Bi",
    coat: { from: "#d6a757", to: "#a97a32", mane: "#17110d" },
    ink: "dark",
    heightCm: 150,
    weightKg: 440,
    maxRiderKg: 72,
    born: 2020,
    sex: "gelding",
    source: "vifarm",
    purposes: ["photo"],
    image: "horse-bi",
    focus: "50% 40%",
  },
  {
    key: "bisam",
    name: "Bí",
    coat: { from: "#6d3a24", to: "#42210f", mane: "#17110d" },
    ink: "light",
    heightCm: 150,
    weightKg: 440,
    maxRiderKg: 70,
    born: 2018,
    sex: "mare",
    source: "bavan",
    purposes: ["beginner"],
    image: "horse-bisam",
    focus: "50% 92%",
  },
  {
    key: "bun",
    name: "Bún",
    coat: { from: "#9b5230", to: "#63301a", mane: "#17110d" },
    ink: "light",
    heightCm: 153,
    weightKg: 455,
    maxRiderKg: 78,
    born: 2019,
    sex: "gelding",
    source: "bavan",
    purposes: ["experienced", "photo"],
    image: "horse-bun",
    focus: "50% 25%",
  },
  {
    key: "bao",
    name: "Bao",
    coat: { from: "#b8683a", to: "#86421f", mane: "#a35a30" },
    ink: "light",
    heightCm: 151,
    weightKg: 445,
    maxRiderKg: 75,
    born: 2015,
    sex: "mare",
    source: "bavan",
    purposes: ["beginner", "photo"],
    image: "horse-bao",
    focus: "35% 60%",
  },
];

export const purposes = ["beginner", "family", "experienced", "wagon", "photo"] as const satisfies readonly HorsePurpose[];

export const mascot = horses.find((horse) => horse.mascot)!;
