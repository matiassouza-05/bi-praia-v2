"use client";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, CircleMarker, Tooltip, Polyline, ZoomControl } from "react-leaflet";

export default function MapView({ center, zoom = 13, markers = [], line = null, height = 300 }) {
  return (
    <div style={{ height, width: "100%", borderRadius: 14, overflow: "hidden", isolation: "isolate" }}>
      <MapContainer center={center} zoom={zoom} style={{ height: "100%", width: "100%" }} scrollWheelZoom={false} zoomControl={false}>
        <ZoomControl position="bottomleft" />
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {line && <Polyline positions={line} pathOptions={{ color: "#0e2f36", weight: 4, dashArray: "8 8" }} />}
        {markers.map((m, i) => (
          <CircleMarker key={i} center={m.pos} radius={9}
            pathOptions={{ color: "#fff", weight: 2, fillColor: m.color || "#f0563d", fillOpacity: 1 }}>
            <Tooltip permanent direction="top" offset={[0, -8]}>{m.label}</Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
