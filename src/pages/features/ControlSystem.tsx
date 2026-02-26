import Header from "@/components/Header";
import Footer from "@/components/Footer";
import featureDispatch from "@/assets/feature-dispatch-1.jpg";
import surveillenceHero from "@/assets/Surveilence_2.jpg";
import surveillence1 from "@/assets/Surveilence_1.jpg";
import featureDispatch1 from "@/assets/feature-dispatch-2.png";
import featureDispatch2 from "@/assets/feature-dispatch-3.png";
import featureDispatch3 from "@/assets/feature-dispatch-4.jpg";
import featureDispatch4 from "@/assets/feature-dispatch-5.jpg";


const ControlSystem = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        {/* Hero Section with Title and Video */}
        <section className="py-12 md:py-20 overflow-hidden bg-gradient-hero">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
              <div className="animate-fade-up space-y-6">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                  Dispatch, Control and Surveillance System
                </h1>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Operator console and Surveillance System</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Dynamic bus dispatch and control system</span>
                  </li>
                </ul>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="rounded-2xl overflow-hidden shadow-large">
                  <img
                    src={surveillenceHero}
                    alt="Control System"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Route Level Monitoring Section */}
        <section className="py-12 md:py-20 overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-8 md:mb-12 animate-fade-up">
              Route Level Monitoring
            </h2>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center mb-8 md:mb-12 animate-fade-up">
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Passenger load, Crowding level, Congestion</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">CCTV feeds from buses and bus stop (options to integrate)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Panic response system</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Real-time bus trajectory monitoring for detection of bus bunching</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={surveillence1}
                  alt="Route Monitoring"
                  className="w-full h-[400px] object-contain"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center animate-fade-up">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={featureDispatch2}
                  alt="ETA Prediction"
                  className="w-full h-[400px] object-contain"
                />
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Estimated time of arrival of buses at bus stops</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Hybrid technique combining bus dwell time predictions with link running time</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Flexibility in model calibration for realistic ETAs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Bus Dispatch Section */}
        <section className="py-12 md:py-20 overflow-hidden bg-muted/30">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12 animate-fade-up">
              <div>
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-8">
                  Dynamic bus dispatch and control system
                </h2>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Hybrid holding strategy combining Schedule based, Headway based and Optimisation based approaches</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Stabilizing the disrupted bus system with the introduction of delays for all affected buses and bringing the system back to the target schedule</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground text-lg">Driver information system</span>
                  </li>
                </ul>
              </div>
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  The public bus transit system operates in general traffic and is vulnerable to uncertainties in travel time and passenger demand. A small delay can induce larger delays in a high frequency transit over time and it will lead the buses to move in pairs or platoons instead of being evenly spaced.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  This is generally perceived as a system with low reliability. The dynamic control system reacts to these disruptions in real time. It can control the adverse effect of bus bunching, overcrowding and schedule sliding and can improve the reliability of the service.
                </p>
              </div>
            </div>

            {/* Diagram Section */}
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 animate-fade-up">
              <div className="space-y-4">
                <img
                  src={featureDispatch3}
                  alt="Space time diagram"
                  className="w-full h-auto object-contain shadow-lg"
                />
                <p className="text-center text-muted-foreground text-sm">
                  Space time diagram for buses with no delay
                </p>
              </div>

              <div className="space-y-4">
                <img
                  src={featureDispatch4}
                  alt="Bus bunching diagram"
                  className="w-full h-auto object-contain shadow-lg"
                />
                <p className="text-center text-muted-foreground text-sm">
                  Time space diagram showing bus bunching event
                </p>
              </div>

              <div className="flex items-center">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground">Flexible control points</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground">Flexible slack times</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground">Flexible cost function</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground">Genetic algorithm-based optimization</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ControlSystem;
