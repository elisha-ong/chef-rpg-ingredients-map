import test from "node:test";
import assert from "node:assert/strict";

import { buildMarkers, filterMarkers } from "../src/markerUtils.js";

test("buildMarkers maps valid locations and skips malformed data", () => {
  const coordinates = [
    { id: "apple", x: 10, y: 20 },
    { id: "missing", x: 30, y: 40 },
    { id: "apple", x: "bad", y: 50 },
  ];
  const items = { apple: { name: "Apple", type: "fruit" } };

  assert.deepEqual(buildMarkers(coordinates, items), [{
    id: "apple-0",
    position: [20, 10],
    itemName: "Apple",
    itemType: "fruit",
  }]);
});

test("filterMarkers is case-insensitive and trims whitespace", () => {
  const markers = [{ itemName: "Wild Apple" }, { itemName: "Rice" }];

  assert.deepEqual(filterMarkers(markers, " APP "), [markers[0]]);
  assert.equal(filterMarkers(markers, " "), markers);
});
