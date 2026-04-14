"use client";

import { Map, MapTileLayer, MapZoomControl } from "@/components/ui/map";

export default function RevenueMap() {
  return (
    <div className="relative z-0 h-[220px] w-full overflow-hidden rounded-lg border border-zinc-100">
      <Map center={[39.8283, -98.5795]} zoom={3} className="h-full w-full min-h-0">
        <MapTileLayer url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png" />
        <MapZoomControl position="top-2 right-2" />
      </Map>
    </div>
  );
}
