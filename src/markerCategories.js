export const MARKER_CATEGORIES = [
  { id: "vegetables", label: "Vegetables", types: ["vegetable"] },
  { id: "fruits", label: "Fruits", types: ["fruit"] },
  { id: "grains", label: "Grains", types: ["grain"] },
  { id: "herbs", label: "Herbs", types: ["herb", "grass"] },
  { id: "seafood", label: "Seafood", types: ["seafood"] },
  { id: "meat", label: "Meat", types: ["animal"] },
  { id: "animal-products", label: "Animal Products", types: ["animal-drop"] },
  { id: "locations", label: "Locations", types: ["building"] },
];

export const ALL_MARKER_TYPES = MARKER_CATEGORIES.flatMap(({ types }) => types);
