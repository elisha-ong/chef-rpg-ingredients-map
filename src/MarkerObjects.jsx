import MarkerComponent from "./MarkerComponent.jsx";
import { buildMarkers, filterMarkers } from "./markerUtils.js";

import coordinates from "./lib/coordinates.json";
import items from "./lib/itemData.json";

const markerObjects = buildMarkers(coordinates, items);

function MarkerObjects({ filter }) {
    const filteredMarkers = filterMarkers(markerObjects, filter);

    return (
        <>
            {filteredMarkers.map((marker) => (
                <MarkerComponent key={marker.id} markerObject={marker} />
            ))}
        </>
    );
}

export default MarkerObjects;
