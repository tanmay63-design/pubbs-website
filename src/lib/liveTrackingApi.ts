const LIVE_BASE_URL = (
  import.meta.env.VITE_LIVE_TRACKING_URL || 'http://localhost:8080/api/live-tracking'
).replace(/\/+$/, '');

export interface Stop {
  stop_name: string;
  up_lat: number;
  up_long: number;
  dn_lat?: number;
  dn_long?: number;
}

export interface Route {
  id?: number;
  name: string;
  polyline: string;
  dn_polyline?: string;
  stops: Stop[];
}

export interface BusLocation {
  latitude: number;
  longitude: number;
  speed: number;
}

export interface Bus {
  id: number;
  imei: string;
  registration_number: string;
  route_id?: number;
  route?: string;
  location: BusLocation;
}

export const liveTrackingApi = {
  getRoutes: async (): Promise<Route[]> => {
    try {
      const response = await fetch(`${LIVE_BASE_URL}/routes/`);
      if (!response.ok) {
        console.error(`Routes fetch failed: ${response.status}`, await response.text().catch(() => ''));
        return [];
      }
      const data = await response.json();
      console.log('[LiveTracking] routes raw response:', data);
      const raw = Array.isArray(data) ? data : (data.routes || data.data || []);
      const routes = raw.map((r: Route & { route?: string; id?: unknown }) => ({
        ...r,
        name: r.name || r.route || String(r.id ?? ''),
      }));
      console.log('[LiveTracking] routes parsed:', routes.length, 'routes');
      return routes;
    } catch (error) {
      console.error('Failed to fetch routes:', error);
      return [];
    }
  },

  getBuses: async (): Promise<Bus[]> => {
    try {
      const response = await fetch(`${LIVE_BASE_URL}/buses/`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Failed to fetch buses:', error);
      return [];
    }
  },
};
