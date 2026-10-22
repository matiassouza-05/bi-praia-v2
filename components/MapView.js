"use client";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Tooltip, Polyline } from "react-leaflet";

export default function MapView({ center, zoom = 13, markers = [], line = null, height = 300 }) {
  return (
    <div style={{ height, width: "100%", borderRadius: 16, overflow: "hidden", border: "1px solid #e2e5dd" }}>
      <MapContainer center={center} zoom={zoom} style={{ height: "100%", width: "100%" }} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {line && <Polyline positions={line} pathOptions={{ color: "#1f6feb", weight: 4, dashArray: "8 8" }} />}
        {markers.map((m, i) => (
          <CircleMarker key={i} center={m.pos} radius={9}
            pathOptions={{ color: "#fff", weight: 2, fillColor: m.color || "#ec7a1c", fillOpacity: 1 }}>
            <Tooltip permanent direction="top" offset={[0, -8]}>{m.label}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
