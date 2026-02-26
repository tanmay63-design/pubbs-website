import Header from "@/components/Header";
import Footer from "@/components/Footer";
import featureTimetable from "@/assets/feature-timetable.jpg";
import featureTimetable1 from "@/assets/feature-timetable-1.jpg";
import featureTimetable2 from "@/assets/feature-timetable-2.jpg";



const FrequencySettings = () => {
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
                  Frequency Settings & Timetable Development
                </h1>
                <p className="text-muted-foreground leading-relaxed" style={{ fontSize: '1.25rem' }}>
                  Bus service design based on user perception and expectation of service attributes such as crowding level, waiting time, travel time, etc. are important in maintaining the attractiveness of the bus transit. Similarly, operators need to keep their costs down to ensure profitability. Thus operator costs such as fuel cost, vehicle maintenance cost, vehicle depreciation cost, staff wages, etc. are considered along with user costs. Additionally, penalty cost for the passenger not served is given consideration since it increases inconvenience for the users and fare loss for the operators.
                </p>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="rounded-2xl overflow-hidden shadow-large">
                  <img
                    src={featureTimetable}
                    alt="Frequency Settings"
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
              <div className="rounded-2xl overflow-hidden">
                <img
                  src={featureTimetable1}
                  alt="Frequency Settings"
                  className="w-full h-[400px] object-contain"
                />
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Period wise frequency setting using ride check method
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Test multiple frequency setting scenarios by making subtle changes form system generated solutions
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Simulation based optimization approach to mimic actual conditions throughout the day and finding the best solution
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Dark Section with Constraints */}
        <section className="py-12 md:py-20 overflow-hidden bg-slate-900">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto animate-fade-up">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-8">
                Extensive list of constraints for ensuring equity, efficiency and service quality
              </h2>
              <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Maximum on board crowding level for each trip
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Maximum passenger waiting time
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Minimum crowding level for each trip
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Minimum passenger waiting time
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Minimum passengers per trip
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Maximum operation cost per passenger
                    </span>
                  </li>
                </ul>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Maximum percentage of passenger lost
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Minimum cost recovery ratio
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Maximum fleet size
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Maximum number of engaged buses
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      And many others
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-gray-300" style={{ fontSize: '1.25rem' }}>
                      Fleet size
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
                      Create timetables, dispatch sequence, stop timetable and calculate cost of bus operations
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Determine fleet sizes required and their utilization
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Advance ridership prediction models integrating LAND USE & ETM data
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-large">
                <img
                  src={featureTimetable2}
                  alt="Timetable Development"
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

export default FrequencySettings;
