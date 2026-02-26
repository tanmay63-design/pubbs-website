import Header from "@/components/Header";
import Footer from "@/components/Footer";
import featureCrew from "@/assets/feature-crew-1.jpg";
import featureCrew1 from "@/assets/feature-scheduling-2.png";


const CrewRostering = () => {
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
                  Crew Rostering
                </h1>
              </div>
              <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="rounded-2xl overflow-hidden shadow-large">
                  <img
                    src={featureCrew}
                    alt="Crew Rostering"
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
                  src={featureCrew1}
                  alt="Crew Management"
                  className="w-full h-[400px] object-cover  "
                />
              </div>
              <div>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <span className="inline-block w-2 h-2 rounded-full bg-primary mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground" style={{ fontSize: '1.25rem' }}>
                      Shift wise crew requirement and rostering
                    </span>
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

export default CrewRostering;
