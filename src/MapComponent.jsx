import { useState } from 'react';
import { MapContainer, ImageOverlay } from 'react-leaflet';
import L from 'leaflet';
import MarkerObjects from './MarkerObjects';
import Sidebar from './Sidebar';
import { ALL_MARKER_TYPES, MARKER_CATEGORIES } from './markerCategories.js';

import "leaflet/dist/leaflet.css";
import mapImageUrl from './assets/game-map.png';
import summerMapImageUrl from './assets/game-map-summer.png';
import autumnMapImageUrl from './assets/game-map-autumn.png';
import winterMapImageUrl from './assets/game-map-winter.png';

const SEASON_MAPS = {
  spring: mapImageUrl,
  summer: summerMapImageUrl,
  autumn: autumnMapImageUrl,
  winter: winterMapImageUrl,
};

function MapComponent() {
  const [filter, setFilter] = useState("");
  const [visibleTypes, setVisibleTypes] = useState(() => new Set(ALL_MARKER_TYPES));
  const [season, setSeason] = useState("spring");
  const [includeUnavailable, setIncludeUnavailable] = useState(false);
  const bounds = [
    [0, 0], 
    [1080, 1920]
  ];

  const handleCategoryToggle = (categoryTypes) => {
    setVisibleTypes((currentTypes) => {
      const nextTypes = new Set(currentTypes);
      const categoryIsVisible = categoryTypes.every((type) => nextTypes.has(type));

      categoryTypes.forEach((type) => {
        if (categoryIsVisible) nextTypes.delete(type);
        else nextTypes.add(type);
      });

      return nextTypes;
    });
  };

  const handleSetAllCategories = (visible) => {
    setVisibleTypes(new Set(visible ? ALL_MARKER_TYPES : []));
  };

  return (
    <main className="map-layout">
      <Sidebar
        categories={MARKER_CATEGORIES}
        visibleTypes={visibleTypes}
        onSearch={setFilter}
        onToggleCategory={handleCategoryToggle}
        onSetAllCategories={handleSetAllCategories}
        season={season}
        onSeasonChange={setSeason}
        includeUnavailable={includeUnavailable}
        onIncludeUnavailableChange={setIncludeUnavailable}
      />
      <MapContainer 
        style={{ width: '100vw', height: '100vh' }}
        center={[500, 960]} 
        zoom={0}
        minZoom={-2}
        maxBounds={bounds}
        attributionControl={false}
        crs={L.CRS.Simple}
      >
        <ImageOverlay
          url={SEASON_MAPS[season]}
          bounds={bounds}
          opacity={1}
          zIndex={10}
        />
        <MarkerObjects
          filter={filter}
          visibleTypes={visibleTypes}
          season={season}
          includeUnavailable={includeUnavailable}
        />
      </MapContainer>
    </main>
  );
}

export default MapComponent;
