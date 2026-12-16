// levels.js — the four postcards, in the order the hunt visits them.
// Each level pairs a scene painter with its difference list; the right-hand
// picture is the same painter with every difference id switched on.
import { paintMarket, MARKET_DIFFS } from "./scene-market.js";
import { paintReef, REEF_DIFFS } from "./scene-reef.js";
import { paintSnow, SNOW_DIFFS } from "./scene-snow.js";
import { paintGarden, GARDEN_DIFFS } from "./scene-garden.js";

export const LEVELS = [
  {
    name: "The Lantern Market",
    place: "Postcard 1 · Dusk Lane",
    tagline: "Seven details went wandering between the stalls.",
    paint: paintMarket,
    diffs: MARKET_DIFFS,
    seconds: 180,
    hints: 3,
    accent: "#ff8fa3",
  },
  {
    name: "Coral Reef Cove",
    place: "Postcard 2 · The Lagoon Floor",
    tagline: "Eight changes are hiding in the reef.",
    paint: paintReef,
    diffs: REEF_DIFFS,
    seconds: 190,
    hints: 3,
    accent: "#4dd0c4",
  },
  {
    name: "The Snowy Cabin",
    place: "Postcard 3 · Aurora Hollow",
    tagline: "Nine quiet changes under the snow.",
    paint: paintSnow,
    diffs: SNOW_DIFFS,
    seconds: 200,
    hints: 3,
    accent: "#a9cdea",
  },
  {
    name: "Botanical Glasshouse",
    place: "Postcard 4 · Late-Morning Sun",
    tagline: "Ten small swaps among the flowers. The hardest card.",
    paint: paintGarden,
    diffs: GARDEN_DIFFS,
    seconds: 210,
    hints: 4,
    accent: "#ffd166",
  },
];

export function changedSet(level) {
  return new Set(level.diffs.map((d) => d.id));
}

export const NO_CHANGES = new Set();
