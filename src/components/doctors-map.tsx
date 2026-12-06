import { useEffect, useRef } from "react";
import L from "leaflet";
import { DOCTORS, AIU } from "@/lib/doctors";

export function DoctorsMap({ highlightId, onSelect }: { highlightId?: string; onSelect?: (id: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!ref.current || mapRef.current) return;
    const map = L.map(ref.current, { zoomControl: true, scrollWheelZoom: false }).setView([AIU.lat, AIU.lng], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
      maxZoom: 19,
    }).addTo(map);

    L.marker([AIU.lat, AIU.lng], {
      icon: L.divIcon({
        className: "",
        html: `<div style="background:linear-gradient(135deg,#3b82f6,#10b981);color:#fff;padding:6px 10px;border-radius:999px;font-size:11px;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,0.25)">📍 AIU — انت هنا</div>`,
        iconSize: [120, 28],
        iconAnchor: [60, 14],
      }),
    }).addTo(map);

    DOCTORS.forEach((d) => {
      const isHi = d.id === highlightId;
      const m = L.marker([d.lat, d.lng], {
        icon: L.divIcon({
          className: "",
          html: `<div style="background:${isHi ? "#10b981" : "#fff"};color:${isHi ? "#fff" : "#1e3a8a"};border:2px solid ${isHi ? "#047857" : "#3b82f6"};padding:4px 8px;border-radius:10px;font-size:11px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,0.18);white-space:nowrap">🩺 ${d.specialty}</div>`,
          iconSize: [110, 26],
          iconAnchor: [55, 13],
        }),
      }).addTo(map);
      m.bindPopup(
        `<div style="font-family:system-ui;min-width:180px"><strong>${d.nameAr}</strong><br/><span style="color:#475569">${d.specialtyAr} · ${d.facilityAr}</span><br/>⭐ ${d.rating} · ${d.price} EGP · queue ${d.queue}</div>`
      );
      m.on("click", () => onSelect?.(d.id));
    });

    mapRef.current = map;
    setTimeout(() => map.invalidateSize(), 200);
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [highlightId, onSelect]);

  return <div ref={ref} className="w-full h-[420px] rounded-2xl overflow-hidden shadow-card border border-border" />;
}
