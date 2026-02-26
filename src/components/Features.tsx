import { Link } from "react-router-dom";
import featurePlanning from "@/assets/feature-planning.png";
import featureNetwork from "@/assets/feature-network.png";
import featureTimetable from "@/assets/feature-timetable.jpg";
import featureScheduling from "@/assets/feature-scheduling.jpg";
import featureCrew from "@/assets/feature-crew.jpg";
import featureDispatch from "@/assets/feature-dispatch.png";
import featureConsole from "@/assets/feature-console.jpg";

const features = [
  {
    title: "Bus Service Planning and Operation Software",
    image: featurePlanning,
    link: "/software",
  },
  {
    title: "Network creation and visualization",
    image: featureNetwork,
    link: "/features/network",
  },
  {
    title: "Single depot multiple route frequency setting and timetable development",
    image: featureTimetable,
    link: "/features/frequency-settings",
  },
  {
    title: "Single and Multiple route sequential and simultaneous scheduling",
    image: featureScheduling,
    link: "/features/scheduling",
  },
  {
    title: "Crew Rostering",
    image: featureCrew,
    link: "/features/crew-rostering",
  },
  {
    title: "Dispatch, Control and Surveillance System",
    image: featureDispatch,
    link: "/features/control-system",
  },
  {
    title: "Onboard driver console",
    image: featureConsole,
    link: "/features/driver-console",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-12 md:py-20 bg-secondary/30 animate-fade-up animation-delay-400 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4">Features</h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto px-4">
            Comprehensive suite of tools designed for modern bus transit operations
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <Link
              to={feature.link}
              key={index}
              className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 shadow-soft border border-border hover:shadow-medium transition-all duration-300 group"
            >
              <div className="w-full h-40 md:h-48 mb-3 md:mb-4 rounded-lg md:rounded-xl overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-base md:text-lg font-semibold text-card-foreground leading-snug">{feature.title}</h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
