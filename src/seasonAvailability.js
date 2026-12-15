export const SEASONS = ["spring", "summer", "autumn", "winter"];

// Sources: https://chefrpg.wiki.gg/wiki/Gathering and
// https://www.neoseeker.com/chef-rpg/Ingredients_Map
export const SEASON_AVAILABILITY = {
  Asparagus: ["high", "low", "very-low", "unavailable"],
  "Wild Carrot": ["high", "low", "high", "unavailable"],
  Chili: ["low", "low", "high", "unavailable"],
  Cranberry: ["low", "low", "high", "unavailable"],
  Elderberry: ["low", "low", "high", "unavailable"],
  Honeycomb: ["high", "high", "high", "unavailable"],
  Lettuce: ["low", "high", "high", "unavailable"],
  "Mint Leaf": ["low", "low", "high", "unavailable"],
  Mushroom: ["high", "low", "high", "unavailable"],
  Raspberry: ["low", "low", "high", "unavailable"],
  "Wild Rice": ["very-low", "low", "high", "unavailable"],
  Sorghum: ["very-low", "high", "very-low", "low"],
  Spinach: ["high", "low", "high", "unavailable"],
  Strawberry: ["low", "low", "high", "unavailable"],
  Sugarcane: ["high", "high", "high", "unavailable"],
  "Tea Leaf": ["high", "low", "low", "rare"],
  Watercress: ["high", "high", "low", "unavailable"],
  "Red Apple": ["low", "low", "high", "unavailable"],
};

export const AVAILABILITY_LABELS = {
  high: "High",
  low: "Low",
  "very-low": "Very low",
  rare: "Rare",
  unavailable: "Unavailable",
  unknown: "No seasonal data",
};

export function getSeasonAvailability(itemName, season) {
  const seasonIndex = SEASONS.indexOf(season);
  if (seasonIndex === -1) return "unknown";
  return SEASON_AVAILABILITY[itemName]?.[seasonIndex] ?? "unknown";
}
