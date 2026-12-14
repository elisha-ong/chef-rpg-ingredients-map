import { Marker, Tooltip, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';

import icons from './iconMapper.js';
import ingredientIcons from './ingredientIconMapper.js';
import { AVAILABILITY_LABELS, getSeasonAvailability } from './seasonAvailability.js';

const markerIcons = Object.fromEntries(
  Object.entries(icons).map(([type, iconUrl]) => [
    type,
    new Icon({ iconUrl, iconSize: [38, 38], iconAnchor: [19, 38] }),
  ]),
);

const ingredientMarkerIcons = Object.fromEntries(
  Object.entries(ingredientIcons).map(([name, iconUrl]) => [
    name,
    new Icon({ iconUrl, iconSize: [38, 38], iconAnchor: [19, 38] }),
  ]),
);

function MarkerComponent({ markerObject, season }) {
  const availability = getSeasonAvailability(markerObject.itemName, season);
  const baseIcon = ingredientMarkerIcons[markerObject.itemName] ?? markerIcons[markerObject.itemType];
  const icon = availability === "unavailable" && baseIcon
    ? new Icon({ ...baseIcon.options, className: "marker-unavailable" })
    : baseIcon;

  if (!icon) return null;

  return (
    <Marker
        position={markerObject.position}
        icon={icon}>
        <Tooltip direction="top" offset={[0, -32]}>{markerObject.itemName}</Tooltip>
        <Popup>
          <strong>{markerObject.itemName}</strong>
          <br />
          {AVAILABILITY_LABELS[availability]} in {season}
        </Popup>
    </Marker>
  )
}

export default MarkerComponent;
