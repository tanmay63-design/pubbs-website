import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LiveTrackingMap from "@/components/LiveTrackingMap";

const LiveTracking = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-20 md:pt-24 flex flex-col">
        {/* Title bar */}
        <div className="bg-gradient-hero py-6 md:py-8 px-4 md:px-6 lg:px-8">
          <div className="container mx-auto">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Live Bus Tracking</h1>
            <p className="text-muted-foreground mt-1 text-sm md:text-base">
              Real-time bus locations across all active routes
            </p>
          </div>
        </div>
        {/* Map — explicit height so Leaflet can initialise */}
        <div style={{ height: "calc(100vh - 200px)", minHeight: "500px" }}>
          <LiveTrackingMap />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LiveTracking;
