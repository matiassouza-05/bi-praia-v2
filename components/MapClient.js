"use client";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div style={{ height: 300 }} className="rounded-2xl bg-paper animate-pulse" />,
});

export default function MapClient(props) {
  return <MapView {...props} />;
}
