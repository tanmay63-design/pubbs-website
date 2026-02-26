import Header from "@/components/Header";
import Footer from "@/components/Footer";
import featureNetwork from "@/assets/feature-network.png";
import featureNetwork1 from "@/assets/feature-network-1.png";
import featureNetwork2 from "@/assets/feature-network-2.png";
import featureNetwork3 from "@/assets/feature-network-3.png";
import featureNetwork4 from "@/assets/feature-network-4.png";


const Network = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        {/* Hero Section */}
        <section className="py-12 md:py-20 overflow-hidden bg-gradient-hero">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="animate-fade-up">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Network Creation and Visualization
                </h1>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src={featureNetwork}
                    alt="Network Visualization"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1 - Image Left, Text Right */}
        <section className="py-12 md:py-20 overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-up">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={featureNetwork1}
                  alt="Bus Stop Identification"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Identify bus stops, intersections and intermediate points on open source map/satellite image.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Seamless integration of passenger demand at each bus stop at different times of the day.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 - Text Left, Image Right */}
        <section className="py-12 md:py-20 overflow-hidden bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-up">
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Build your route network connecting stops in UP and Down direction.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Advance ridership prediction models integrating LAND USE & ETM data.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={featureNetwork2}
                  alt="Route Network Building"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 - Image Left, Text Right */}
        <section className="py-12 md:py-20 overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-up">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={featureNetwork3}
                  alt="AI-Powered Predictions"
                  className="w-full h-[400px] object-contain"
                />
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Bus travel time prediction at different times of the day using artificial intelligence.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4 - Text Left, Image Right */}
        <section className="py-12 md:py-20 overflow-hidden bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-up">
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Visualize route network served by each depot.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Bus stop details
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={featureNetwork4}
                  alt="Network Visualization"
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Network;
