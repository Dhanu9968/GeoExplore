
import React, { useEffect, useMemo, useState } from 'react';

import {
  MapContainer,
  CircleMarker,
  Popup,
  TileLayer,
  useMap
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';

// Demonstration mining and exploration locations

const miningSites = [
  // Karnataka mining locations
  {
    name: 'Sandur Iron Ore Mines',
    district: 'Ballari',
    state: 'Karnataka',
    mineral: 'Iron Ore',
    type: 'Mining Location',
    lat: 15.1394,
    lng: 76.9214
  },
  {
    name: 'Kolar Gold Mining Location',
    district: 'Kolar',
    state: 'Karnataka',
    mineral: 'Gold',
    type: 'Mining Location',
    lat: 12.9563,
    lng: 78.2708
  },
  {
    name: 'Chitradurga Iron Ore Location',
    district: 'Chitradurga',
    state: 'Karnataka',
    mineral: 'Iron Ore',
    type: 'Exploration Location',
    lat: 14.2251,
    lng: 76.3980
  },
  {
    name: 'Raichur Gold Exploration Location',
    district: 'Raichur',
    state: 'Karnataka',
    mineral: 'Gold',
    type: 'Mining Location',
    lat: 16.2076,
    lng: 77.3463
  },

  // Andhra Pradesh mining locations
  {
    name: 'Mangampeta Barite Deposit',
    district: 'YSR Kadapa',
    state: 'Andhra Pradesh',
    mineral: 'Barite',
    type: 'Mineral Deposit',
    lat: 14.4673,
    lng: 78.8242
  },
  {
    name: 'Anantapur Copper Exploration',
    district: 'Anantapur',
    state: 'Andhra Pradesh',
    mineral: 'Copper',
    type: 'Exploration Location',
    lat: 14.6819,
    lng: 77.6006
  },
  {
    name: 'Kurnool Limestone Location',
    district: 'Kurnool',
    state: 'Andhra Pradesh',
    mineral: 'Limestone',
    type: 'Mining Location',
    lat: 15.8281,
    lng: 78.0373
  },
  {
    name: 'Tirupati Granite Location',
    district: 'Tirupati',
    state: 'Andhra Pradesh',
    mineral: 'Granite',
    type: 'Mining Location',
    lat: 13.6288,
    lng: 79.4192
  }
];

// Fix map size when switching dashboard pages
function MapResizer() {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 300);

    return () => clearTimeout(timer);
  }, [map]);

  return null;
}

export default function KarnatakaMap({
  selectedState = 'Both States',
  layers = { sites: true }
}) {
  const [selectedDistrict, setSelectedDistrict] =
    useState('All Districts');

  // Filter by selected state
  const visibleSites = useMemo(() => {
    if (selectedState === 'Both States') {
      return miningSites;
    }

    return miningSites.filter(
      site => site.state === selectedState
    );
  }, [selectedState]);

  // Reset district selection when state changes
  useEffect(() => {
    setSelectedDistrict('All Districts');
  }, [selectedState]);

  // District options from available mining locations
  const districtOptions = useMemo(() => {
    return [
      ...new Set(visibleSites.map(site => site.district))
    ].sort();
  }, [visibleSites]);

  // Filter mining points by district
  const districtSites = useMemo(() => {
    if (selectedDistrict === 'All Districts') {
      return visibleSites;
    }

    return visibleSites.filter(
      site => site.district === selectedDistrict
    );
  }, [visibleSites, selectedDistrict]);

  return (
    <div className="india-map-wrapper">

      <div className="india-map-heading">
        <div>
          <h3>Geological Mining Map</h3>
          <p>
            Click a mining location to view its details.
          </p>
        </div>

        <span className="map-status">
          Interactive map
        </span>
      </div>

      {/* District filter */}
      <div className="district-filter">
        <label htmlFor="districtSelect">
          Mining District
        </label>

        <select
          id="districtSelect"
          value={selectedDistrict}
          onChange={e => setSelectedDistrict(e.target.value)}
        >
          <option value="All Districts">
            All Mining Districts
          </option>

          {districtOptions.map(district => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>

        <span>
          {districtSites.length} locations found
        </span>
      </div>

      {/* Map */}
      <div className="india-map-canvas">
        <MapContainer
          center={[14.5, 77.5]}
          zoom={6}
          minZoom={5}
          maxZoom={14}
          scrollWheelZoom={true}
          zoomControl={true}
          dragging={true}
          touchZoom={true}
          doubleClickZoom={true}
          boxZoom={true}
          keyboard={true}
          className="india-leaflet-map"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Only mining markers are displayed */}
          {layers.sites !== false &&
            districtSites.map(site => (
              <CircleMarker
                key={site.name}
                center={[site.lat, site.lng]}
                radius={9}
                pathOptions={{
                  color: '#FFFFFF',
                  weight: 2,
                  fillColor: '#E64B35',
                  fillOpacity: 1
                }}
              >
              
<Popup>
  <div className="site-popup">
    <strong className="mining-location-name">
      {site.name}
    </strong>

    <span>
      <b>Mineral:</b> {site.mineral}
    </span>

    <span>
      <b>Location:</b> {site.lat}, {site.lng}
    </span>

    <span>
      <b>District:</b> {site.district}
    </span>

    <span>
      <b>State:</b> {site.state}
    </span>

    <span>
      <b>Type:</b> {site.type}
    </span>
  </div>
</Popup>
  
              </CircleMarker>
            ))}

          <MapResizer />
        </MapContainer>
      </div>

      {/* Legend */}
      <div className="india-map-legend">
        <span>
          <i className="mining-legend" />
          Mining / Exploration Locations
        </span>
      </div>

      {/* Summary */}
      <div className="india-map-summary">
        <div>
          <strong>
            {miningSites.filter(
              site => site.state === 'Karnataka'
            ).length}
          </strong>
          <span>Karnataka Points</span>
        </div>

        <div>
          <strong>
            {miningSites.filter(
              site => site.state === 'Andhra Pradesh'
            ).length}
          </strong>
          <span>Andhra Pradesh Points</span>
        </div>

        <div>
          <strong>{districtSites.length}</strong>
          <span>Visible Points</span>
        </div>
      </div>

    </div>
  );
}
