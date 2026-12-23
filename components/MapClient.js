"use client";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div style={{ height: 420 }} className="rounded-[14px] bg-mist" />,
});

export default function MapClient(props) {
  return <MapView {...props} />;
}
