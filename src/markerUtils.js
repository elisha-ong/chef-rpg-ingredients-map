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

export function filterMarkers(markers, searchTerm = "", visibleTypes) {
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  if (!normalizedSearch && !visibleTypes) return markers;

  return markers.filter(({ itemName, itemType }) =>
    (!visibleTypes || visibleTypes.has(itemType)) &&
    (!normalizedSearch || itemName.toLocaleLowerCase().includes(normalizedSearch)),
  );
}
