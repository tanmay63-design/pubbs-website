import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import software1 from "@/assets/software-1.png";
import software2 from "@/assets/software-2.png";

const ResourceSoftware = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        <section className="py-12 md:py-20 overflow-hidden bg-gradient-hero animate-fade-up">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
                Software Resources
              </h1>
              <p className="text-card-foreground leading-relaxed">
                Access comprehensive software documentation, guides, and technical resources.
              </p>
            </div>
          </div>
        </section>

        {/* PUBBS Transit v1.0 Section */}
        <section className="py-12 md:py-16 overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto">
              {/* Left Content */}
              <div className="space-y-6">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  PUBBS Transit v1.0
                </h2>
                <h3 className="text-xl md:text-2xl text-muted-foreground font-semibold">
                  Bus Service Simulation Software
                </h3>
                <ul className="space-y-3 text-card-foreground">
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Single route frequency setting and timetable development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Single route full day bus service optimization using micro-simulation</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Single route scheduling with dedicated fleet</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Excel based platform utilizing VBA platform</span>
                  </li>
                </ul>
              </div>

              {/* Right Content */}
              <div className="space-y-6">
                <div className="rounded-lg overflow-hidden  aspect-video flex items-center justify-center">
                  <img
                    src={software1}
                    alt="PUBBS Transit v1.0"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Software
                  </Button>
                  <Button size="lg" variant="outline">
                    Manual
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PUBBS Transit v2.0 Section */}
        <section className="py-12 md:py-16 overflow-hidden bg-muted/50">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center max-w-6xl mx-auto">
              {/* Left Content */}
              <div className="space-y-6">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground">
                  PUBBS Transit v2.0
                </h2>
                <h3 className="text-xl md:text-2xl text-muted-foreground font-semibold">
                  Bus Service Planning and Operation Software
                </h3>
                <ul className="space-y-3 text-card-foreground">
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Network creation and visualization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Single depot multiple route frequency setting and timetable development</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Single and Multiple route sequential and simultaneous scheduling</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Crew rostering</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Dispatch, Control and Surveillance System</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 mt-1.5 h-2 w-2 rounded-full bg-primary flex-shrink-0"></span>
                    <span>Driver console</span>
                  </li>
                </ul>
              </div>

              {/* Right Content */}
              <div className="space-y-6">
                <div className="rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                  <img
                    src={software2}
                    alt="PUBBS Transit v2.0"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg">
                    Request for Demo
                  </Button>
                  <Button size="lg" variant="outline">
                    Manual
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ResourceSoftware;
