import Header from "@/components/Header";
import Footer from "@/components/Footer";
import featureScheduling from "@/assets/feature-scheduling-0.jpg";
import scheduling1 from "@/assets/Scheduling_1.jpg";
import scheduling2 from "@/assets/Scheduling_2.jpg";
import featureScheduling1 from "@/assets/feature-scheduling-1.png";
import featureScheduling2 from "@/assets/feature-scheduling-2.png";

const Scheduling = () => {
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
                  Single and Multiple route sequential and simultaneous scheduling
                </h1>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="rounded-2xl overflow-hidden shadow-large">
                  <img
                    src={scheduling1}
                    alt="Bus Scheduling"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1 - Image Left, Text Right */}
        <section className="py-12 md:py-20 overflow-hidden bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-up">
              <div className="rounded-2xl overflow-hidden shadow-large">
                <img
                  src={featureScheduling1}
                  alt="Scheduling Features"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Schedule visualization
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Multiple vehicle dispatch approaches
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      LIFO FIFO Random
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 - Text Left, Image Right */}
        <section className="py-12 md:py-20 overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center animate-fade-up">
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Vehicle allocation and utilization details
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Full day vehicle schedule for either single routes or multiple routes
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-large">
                <img
                  src={scheduling2}
                  alt="Scheduling Analytics"
                  className="w-full object-contain"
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

export default Scheduling;
