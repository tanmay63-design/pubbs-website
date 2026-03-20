import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
// @ts-ignore - no types for @mapbox/polyline
import polyline from "@mapbox/polyline";
import { liveTrackingApi, Route, Bus } from "@/lib/liveTrackingApi";
import { getLiveSocket } from "@/lib/liveSocket";

const STOP_ZOOM_THRESHOLD = 14;

// Deterministic color from route name
function getRouteColor(name: string | undefined): string {
  const colors = [
    "#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6",
    "#06b6d4", "#ec4899", "#84cc16", "#f97316", "#6366f1",
  ];
  if (!name) return colors[0];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

// ~300m tolerance in degrees (0.003° ≈ 333m)
const ROUTE_PROXIMITY_DEG = 0.003;
function isNearRoute(lat: number, lng: number, coords: [number, number][]): boolean {
  for (const [rlat, rlng] of coords) {
    const dlat = lat - rlat;
    const dlng = lng - rlng;
    if (dlat * dlat + dlng * dlng < ROUTE_PROXIMITY_DEG * ROUTE_PROXIMITY_DEG) return true;
  }
  return false;
}

const BUS_ICON_HTML = `
  <div style="display:flex;align-items:center;justify-content:center;width:32px;height:32px;
    background:#3b82f6;border-radius:50%;box-shadow:0 2px 8px rgba(0,0,0,0.35);">
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/>
      <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5
        C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/>
      <circle cx="7" cy="18" r="2"/><circle cx="15" cy="18" r="2"/>
    </svg>
  </div>`;

export default function LiveTrackingMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const routesLayerRef = useRef<Record<string, { line: L.Polyline; color: string; isDn?: boolean; parentRoute?: string }>>({});
  const stopsLayerRef = useRef<L.LayerGroup | null>(null);
  const dnStopsLayerRef = useRef<L.LayerGroup | null>(null);
  const busMarkersRef = useRef<Map<string, L.Marker>>(new Map());
  const pendingBusesRef = useRef<Map<string, Bus>>(new Map());
  const rafRef = useRef<number | null>(null);
  const updateStopVisibilityRef = useRef<(() => void) | null>(null);
  const routeCoordsRef = useRef<[number, number][]>([]);

  // Initialise map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [20.2961, 85.8245],
      zoom: 13,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    stopsLayerRef.current = L.layerGroup().addTo(map);
    dnStopsLayerRef.current = L.layerGroup();

    const updateStopVisibility = () => {
      const zoom = map.getZoom();
      const layer = dnStopsLayerRef.current;
      if (!layer) return;
      if (zoom >= STOP_ZOOM_THRESHOLD) {
        if (!map.hasLayer(layer)) layer.addTo(map);
      } else {
        if (map.hasLayer(layer)) map.removeLayer(layer);
      }
    };

    updateStopVisibilityRef.current = updateStopVisibility;
    map.on("zoomend", updateStopVisibility);
    mapRef.current = map;

    // Ensure Leaflet picks up the container dimensions after CSS settles
    const sizeTimer = setTimeout(() => map.invalidateSize(), 100);

    return () => {
      clearTimeout(sizeTimer);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Fetch routes and render polylines + stops
  useEffect(() => {
    liveTrackingApi.getRoutes().then((routes: Route[]) => {
      const map = mapRef.current;
      if (!map) return;

      // Clear existing layers
      Object.values(routesLayerRef.current).forEach(({ line }) => map.removeLayer(line));
      routesLayerRef.current = {};
      stopsLayerRef.current?.clearLayers();
      if (dnStopsLayerRef.current && map.hasLayer(dnStopsLayerRef.current)) {
        map.removeLayer(dnStopsLayerRef.current);
      }
      dnStopsLayerRef.current?.clearLayers();

      const allCoords: [number, number][] = [];

      routeCoordsRef.current = [];

      console.log('[LiveTrackingMap] rendering', routes.length, 'routes, sample:', JSON.stringify(routes[0]));
      routes.forEach((route) => {
        if (!route.polyline) { console.warn('[LiveTrackingMap] route missing polyline:', route); return; }

        let latLngs: [number, number][];
        try {
          latLngs = polyline.decode(route.polyline, 6);
        } catch {
          return;
        }
        if (!latLngs.length) return;

        const routeColor = getRouteColor(route.name);

        const routeLine = L.polyline(latLngs, { color: routeColor, weight: 4, opacity: 0.75 })
          .bindPopup(`<b>${route.name}</b>`)
          .addTo(map);
        routesLayerRef.current[route.name] = { line: routeLine, color: routeColor };
        allCoords.push(...latLngs);
        routeCoordsRef.current.push(...latLngs);

        if (route.dn_polyline) {
          let dnLatLngs: [number, number][];
          try {
            dnLatLngs = polyline.decode(route.dn_polyline, 6);
          } catch {
            dnLatLngs = [];
          }
          if (dnLatLngs.length) {
            const dnLine = L.polyline(dnLatLngs, { color: routeColor, weight: 4, opacity: 0.55 })
              .bindPopup(`<b>${route.name} (DN)</b>`)
              .addTo(map);
            routesLayerRef.current[`${route.name}_dn`] = { line: dnLine, color: routeColor, isDn: true, parentRoute: route.name };
            allCoords.push(...dnLatLngs);
          }
        }

        (route.stops || []).forEach((stop, index) => {
          const lat = stop.up_lat;
          const lng = stop.up_long;
          if (typeof lat !== "number" || typeof lng !== "number") return;

          const isTerminal = index === 0 || index === route.stops.length - 1;
          const size = isTerminal ? 14 : 10;

          const upIcon = L.divIcon({
            className: "custom-stop-marker",
            html: `<div style="width:${size}px;height:${size}px;background-color:${routeColor};
              border:2px solid white;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div>`,
            iconSize: [size, size],
            iconAnchor: [size / 2, size / 2],
          });

          L.marker([lat, lng], { icon: upIcon })
            .bindPopup(`<b>${stop.stop_name}</b><br/><small>${route.name} · UP</small>`)
            .addTo(stopsLayerRef.current!);

          if (typeof stop.dn_lat === "number" && typeof stop.dn_long === "number") {
            const dnIcon = L.divIcon({
              className: "custom-stop-marker-dn",
              html: `<div style="width:${size}px;height:${size}px;background-color:#ea580c;
                border:2px solid white;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,0.3);"></div>`,
              iconSize: [size, size],
              iconAnchor: [size / 2, size / 2],
            });
            L.marker([stop.dn_lat, stop.dn_long], { icon: dnIcon })
              .bindPopup(`<b>${stop.stop_name}</b><br/><small>${route.name} · DN</small>`)
              .addTo(dnStopsLayerRef.current!);
          }
        });
      });

      if (!map.hasLayer(stopsLayerRef.current!)) stopsLayerRef.current!.addTo(map);

      if (allCoords.length) {
        map.fitBounds(allCoords, { padding: [60, 60] });
        map.once("moveend", () => updateStopVisibilityRef.current?.());
      } else {
        updateStopVisibilityRef.current?.();
      }
    });
  }, []);

  // Connect socket for live bus updates
  useEffect(() => {
    const busIcon = L.divIcon({
      className: "custom-bus-marker",
      html: BUS_ICON_HTML,
      iconSize: [32, 32],
      iconAnchor: [16, 16],
      popupAnchor: [0, -18],
    });

    const socket = getLiveSocket();
    if (!socket) return;
    if (!socket.connected) socket.connect();

    const flushUpdates = () => {
      const map = mapRef.current;
      if (!map) return;
      pendingBusesRef.current.forEach((bus, id) => {
        const { latitude, longitude } = bus.location;
        const coords = routeCoordsRef.current;
        if (coords.length > 0 && !isNearRoute(latitude, longitude, coords)) {
          // Remove stale marker if bus drifted off route
          const stale = busMarkersRef.current.get(id);
          if (stale) { map.removeLayer(stale); busMarkersRef.current.delete(id); }
          return;
        }
        let marker = busMarkersRef.current.get(id);
        if (!marker) {
          marker = L.marker([latitude, longitude], { icon: busIcon })
            .bindPopup(`<b>${bus.registration_number || "Bus"}</b><br/><small>${bus.location.speed?.toFixed(0) ?? 0} km/h</small>`)
            .addTo(map);
          const el = marker.getElement();
          if (el) el.style.transition = "transform 1s ease-out";
          busMarkersRef.current.set(id, marker);
        } else {
          const current = marker.getLatLng();
          const next = L.latLng(latitude, longitude);
          if (current.lat !== next.lat || current.lng !== next.lng) {
            marker.setLatLng(next);
          }
        }
      });
      pendingBusesRef.current.clear();
      rafRef.current = null;
    };

    const onBusLocations = (buses: Bus[]) => {
      if (!Array.isArray(buses)) return;
      if (buses.length) console.log('[LiveTracking] bus sample:', JSON.stringify(buses[0]));
      for (const bus of buses) {
        const id = bus.imei || String(bus.id);
        if (!id || !bus.location) continue;
        pendingBusesRef.current.set(id, bus);
      }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(flushUpdates);
      }
    };

    socket.on("bus_locations", onBusLocations);

    return () => {
      socket.off("bus_locations", onBusLocations);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return <div ref={mapContainerRef} style={{ height: "100%", width: "100%" }} />;
}
