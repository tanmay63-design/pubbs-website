import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Bus, MapPin, Radio, Truck, User, Users, Building2, Map, TicketCheck } from "lucide-react";

// ─── API ─────────────────────────────────────────────────────────────────────

const API_BASE = import.meta.env.VITE_LIVE_SOCKET_URL || "http://localhost:5000";

interface StatsData {
  routes: number;
  stops: number;
  live_buses: number;
  fleet_size: number;
  drivers: number;
  conductors: number;
  depots: number;
  trips_scheduled: number;
  passengers_served: number;
}

async function fetchStats(): Promise<StatsData> {
  const res = await fetch(`${API_BASE}/api/public/stats`);
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.success) {
    const msg = json?.message || `HTTP ${res.status}`;
    console.error("[Reports] Stats fetch failed:", msg, json);
    throw new Error(msg);
  }
  return json.data as StatsData;
}

// ─── Count-up hook ────────────────────────────────────────────────────────────

function useCountUp(target: number, duration = 1800, enabled = true) {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || target === 0) {
      setValue(target);
      return;
    }

    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    }

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, enabled]);

  return value;
}

// ─── Intersection Observer hook ───────────────────────────────────────────────

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ─── Stat card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: number;
  accentClass: string;
  isLive?: boolean;
  animationDelay?: number;
  inView: boolean;
}

function StatCard({
  icon: Icon,
  label,
  value,
  accentClass,
  isLive = false,
  animationDelay = 0,
  inView,
}: StatCardProps) {
  const displayValue = useCountUp(value, 1800, inView);

  return (
    <div
      className="animate-fade-up bg-gradient-card rounded-2xl border border-border p-6 md:p-8 shadow-medium hover:shadow-large transition-all duration-300 hover:-translate-y-1 flex flex-col gap-4"
      style={{ animationDelay: `${animationDelay}ms` }}
    >
      {/* Icon bubble */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${accentClass}`}>
        <Icon className="w-6 h-6 text-white" />
      </div>

      {/* Number + live indicator */}
      <div className="flex items-end gap-2">
        <span className="text-4xl md:text-5xl font-bold text-foreground tabular-nums">
          {displayValue.toLocaleString()}
        </span>
        {isLive && (
          <span className="mb-1 flex items-center gap-1.5 text-emerald-500 text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
            </span>
            Live
          </span>
        )}
      </div>

      {/* Label */}
      <p className="text-muted-foreground font-medium text-base leading-snug">{label}</p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const STATS_CONFIG = [
  {
    key: "routes" as keyof StatsData,
    icon: Bus,
    label: "Routes Operating",
    accentClass: "bg-primary",
    isLive: false,
  },
  {
    key: "stops" as keyof StatsData,
    icon: MapPin,
    label: "Stops Covered",
    accentClass: "bg-primary-dark",
    isLive: false,
  },
  {
    key: "live_buses" as keyof StatsData,
    icon: Radio,
    label: "Live Buses",
    accentClass: "bg-emerald-500",
    isLive: true,
  },
  {
    key: "fleet_size" as keyof StatsData,
    icon: Truck,
    label: "Fleet Size",
    accentClass: "bg-amber-500",
    isLive: false,
  },
  {
    key: "drivers" as keyof StatsData,
    icon: User,
    label: "Active Drivers",
    accentClass: "bg-purple-600",
    isLive: false,
  },
  {
    key: "conductors" as keyof StatsData,
    icon: Users,
    label: "Conductors",
    accentClass: "bg-primary",
    isLive: false,
  },
  {
    key: "depots" as keyof StatsData,
    icon: Building2,
    label: "Depots",
    accentClass: "bg-sky-500",
    isLive: false,
  },
  {
    key: "trips_scheduled" as keyof StatsData,
    icon: Map,
    label: "Trips Scheduled",
    accentClass: "bg-indigo-500",
    isLive: false,
  },
  {
    key: "passengers_served" as keyof StatsData,
    icon: TicketCheck,
    label: "Passengers Served",
    accentClass: "bg-rose-500",
    isLive: false,
  },
];

const Reports = () => {
  const { ref: gridRef, inView } = useInView(0.1);

  const { data, isLoading, isError } = useQuery<StatsData>({
    queryKey: ["public-stats"],
    queryFn: fetchStats,
    staleTime: 60_000,
    refetchInterval: 120_000,
    retry: false,
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        {/* ── Hero ── */}
        <section className="py-16 md:py-24 bg-gradient-hero">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 text-center">
            <div className="animate-fade-up max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Live Data
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                PUBBS Transit at a Glance
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl leading-relaxed">
                Real-time statistics drawn live from our operational database — reflecting the scale and reach of the PUBBS Transit network.
              </p>
            </div>
          </div>
        </section>

        {/* ── Stats Grid ── */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">

            {/* Loading skeleton */}
            {isLoading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-gradient-card rounded-2xl border border-border p-6 md:p-8 shadow-medium h-44 animate-pulse"
                  />
                ))}
              </div>
            )}

            {/* Error state */}
            {isError && !isLoading && (
              <div className="text-center py-16 text-muted-foreground">
                <p className="text-lg font-medium">Unable to load statistics at this time.</p>
                <p className="text-sm mt-2">Please try refreshing the page.</p>
              </div>
            )}

            {/* Data */}
            {data && (
              <div
                ref={gridRef}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
              >
                {STATS_CONFIG.map((cfg, idx) => (
                  <StatCard
                    key={cfg.key}
                    icon={cfg.icon}
                    label={cfg.label}
                    value={data[cfg.key]}
                    accentClass={cfg.accentClass}
                    isLive={cfg.isLive}
                    animationDelay={idx * 100}
                    inView={inView}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Reports;
