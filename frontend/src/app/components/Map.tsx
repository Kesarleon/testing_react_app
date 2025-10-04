'use client';

import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import { LatLngExpression, GeoJsonObject } from 'leaflet';

interface MapProps {
  onZoneClick: (zoneName: string) => void;
}

const Map = ({ onZoneClick }: MapProps) => {
  const [geoJsonData, setGeoJsonData] = useState<GeoJsonObject | null>(null);

  useEffect(() => {
    fetch('http://localhost:8000/map-data')
      .then(response => response.json())
      .then(data => setGeoJsonData(data as GeoJsonObject))
      .catch(error => console.error('Error fetching GeoJSON data:', error));
  }, []);

  const onEachFeature = (feature: any, layer: any) => {
    layer.on({
      click: () => {
        onZoneClick(feature.properties.name);
      },
    });
    layer.bindTooltip(feature.properties.name, { permanent: true, direction: 'center', className: 'my-labels' });
  };

  const position: LatLngExpression = [51.75, 0.5];

  return (
    <MapContainer center={position} zoom={9} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      {geoJsonData && (
        <GeoJSON
            data={geoJsonData}
            onEachFeature={onEachFeature}
            style={() => ({
                color: '#4a83ec',
                weight: 2,
                fillColor: '#4a83ec',
                fillOpacity: 0.3
            })}
        />
      )}
    </MapContainer>
  );
};

export default Map;