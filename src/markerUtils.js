import { getSeasonAvailability } from "./seasonAvailability.js";


export function buildMarkers(coordinates, items) {
  return coordinates.flatMap((location, index) => {
    const item = items[location.id];

    if (
      !item ||
      typeof item.name !== "string" ||
      typeof item.type !== "string" ||
      !Number.isFinite(location.x) ||
      !Number.isFinite(location.y)
    ) {
      return [];
    }

    return [{
      id: `${location.id}-${index}`,
      position: [location.y, location.x],
      itemName: item.name,
      itemType: item.type,
    }];
  });
}

export function filterMarkers(markers, searchTerm = "", visibleTypes, seasonOptions) {
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  if (!normalizedSearch && !visibleTypes && !seasonOptions) return markers;

  return markers.filter(({ itemName, itemType }) => {
    const availability = seasonOptions
      ? getSeasonAvailability(itemName, seasonOptions.season)
      : "unknown";
    const seasonIsVisible = !seasonOptions || seasonOptions.includeUnavailable || availability !== "unavailable";

    return seasonIsVisible &&
      (!visibleTypes || visibleTypes.has(itemType)) &&
      (!normalizedSearch || itemName.toLocaleLowerCase().includes(normalizedSearch));
  });
}
