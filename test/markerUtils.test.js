import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { buildMarkers, filterMarkers } from "../src/markerUtils.js";

const readJson = (relativePath) => JSON.parse(
  readFileSync(new URL(relativePath, import.meta.url), "utf8"),
);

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

test("buildMarkers assigns stable, unique IDs to duplicate item locations", () => {
  const coordinates = [
    { id: 1, x: 10, y: 20 },
    { id: 1, x: 30, y: 40 },
  ];
  const items = [null, { name: "Apple", type: "fruit" }];

  const markers = buildMarkers(coordinates, items);

  assert.deepEqual(markers.map(({ id }) => id), ["1-0", "1-1"]);
  assert.deepEqual(markers.map(({ position }) => position), [[20, 10], [40, 30]]);
});

test("buildMarkers rejects invalid item fields and coordinates", () => {
  const coordinates = [
    { id: "no-name", x: 1, y: 2 },
    { id: "no-type", x: 1, y: 2 },
    { id: "infinite", x: Infinity, y: 2 },
  ];
  const items = {
    "no-name": { type: "fruit" },
    "no-type": { name: "Apple" },
    infinite: { name: "Apple", type: "fruit" },
  };

  assert.deepEqual(buildMarkers(coordinates, items), []);
});

test("filterMarkers is case-insensitive and trims whitespace", () => {
  const markers = [{ itemName: "Wild Apple" }, { itemName: "Rice" }];

  assert.deepEqual(filterMarkers(markers, " APP "), [markers[0]]);
  assert.equal(filterMarkers(markers, " "), markers);
});

test("filterMarkers returns no matches without mutating input", () => {
  const markers = [{ itemName: "Apple" }];

  assert.deepEqual(filterMarkers(markers, "rice"), []);
  assert.deepEqual(markers, [{ itemName: "Apple" }]);
});

test("filterMarkers combines search and category visibility", () => {
  const markers = [
    { itemName: "Wild Carrot", itemType: "vegetable" },
    { itemName: "Wild Rice", itemType: "grain" },
    { itemName: "Sorghum", itemType: "grain" },
  ];

  assert.deepEqual(
    filterMarkers(markers, "wild", new Set(["grain"])),
    [markers[1]],
  );
  assert.deepEqual(filterMarkers(markers, "", new Set()), []);
});

test("filterMarkers hides seasonally unavailable markers unless requested", () => {
  const markers = [
    { itemName: "Asparagus", itemType: "vegetable" },
    { itemName: "Sorghum", itemType: "grain" },
    { itemName: "Town Hall", itemType: "building" },
  ];

  assert.deepEqual(
    filterMarkers(markers, "", undefined, { season: "winter", includeUnavailable: false }),
    [markers[1], markers[2]],
  );
  assert.deepEqual(
    filterMarkers(markers, "", undefined, { season: "winter", includeUnavailable: true }),
    markers,
  );
});


test("all production coordinates resolve to valid, supported markers", () => {
  const coordinates = readJson("../src/lib/coordinates.json");
  const items = readJson("../src/lib/itemData.json");
  const itemTypes = readJson("../src/lib/itemTypes.json");
  const supportedTypes = new Set(itemTypes.map(({ type }) => type));

  const markers = buildMarkers(coordinates, items);

  assert.equal(markers.length, coordinates.length);
  assert.equal(new Set(markers.map(({ id }) => id)).size, markers.length);
  assert.equal(markers.every(({ itemType }) => supportedTypes.has(itemType)), true);
});
