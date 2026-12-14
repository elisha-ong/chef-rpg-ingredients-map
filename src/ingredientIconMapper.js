const iconModules = import.meta.glob(
  "./assets/ingredient-icons/*.png",
  { eager: true, query: "?url", import: "default" },
);

const iconsByFilename = Object.fromEntries(
  Object.entries(iconModules).map(([path, url]) => [
    path.split("/").at(-1).replace(/\.png$/i, "").toLocaleLowerCase(),
    url,
  ]),
);

const aliases = {
  Boar: "Boar Meat",
  Crab: "Crab Meat",
  Elderberry: "Elderberries",
  Elk: "Elk Rib",
  Pheasant: "Raw Pheasant",
  Sugarcane: "Sugar Cane",
  "Tea Leaf": "Tea Leaves",
};

const mapIngredientNames = [
  "Asparagus",
  "Boar",
  "Chili",
  "Clam",
  "Crab",
  "Cranberry",
  "Elderberry",
  "Elk",
  "Egg",
  "Honeycomb",
  "Lettuce",
  "Mint Leaf",
  "Mushroom",
  "Pheasant",
  "Raspberry",
  "Red Apple",
  "Seaweed",
  "Sorghum",
  "Spinach",
  "Strawberry",
  "Sugarcane",
  "Tea Leaf",
  "Watercress",
  "Wild Carrot",
  "Wild Rice",
];

const ingredientIcons = Object.fromEntries(
  mapIngredientNames.flatMap((name) => {
    const filename = aliases[name] ?? name;
    const url = iconsByFilename[filename.toLocaleLowerCase()];
    return url ? [[name, url]] : [];
  }),
);

export default ingredientIcons;
