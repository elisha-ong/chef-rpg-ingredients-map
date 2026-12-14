import MarkerComponent from "./MarkerComponent.jsx";
import { buildMarkers, filterMarkers } from "./markerUtils.js";

import coordinates from "./lib/coordinates.json";
import items from "./lib/itemData.json";

const markerObjects = buildMarkers(coordinates, items);

function MarkerObjects({ filter, visibleTypes, season, includeUnavailable }) {
    const filteredMarkers = filterMarkers(markerObjects, filter, visibleTypes, {
        season,
        includeUnavailable,
    });

    return (
        <>
            {filteredMarkers.map((marker) => (
                <MarkerComponent key={marker.id} markerObject={marker} season={season} />
            ))}
        </>
    );
}

export default MarkerObjects;
