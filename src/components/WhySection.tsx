import { CheckCircle } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import benefit1 from "@/assets/Carousal_1.jpg";
import benefit2 from "@/assets/Carousal_2.jpg";
import benefit3 from "@/assets/Carousal_3.jpg";
import benefit4 from "@/assets/Carousal_4.jpg";
import benefit5 from "@/assets/Carousal_5.jpg";
import benefit6 from "@/assets/Carousal_6.jpg";

const WhySection = () => {
  const benefits = [
    "Software designed to reduce the operation cost of all buses for each trip for each route from each terminal while improving passenger comfort.",
    "System is flexible to work on various levels of ITS infrastructure (On board driver console, CCTV cameras within buses and bus stops and APC modules within buses).",
    "Software and training will be provided free of cost. Maintenance/hosting/subscription cost is insignificant compared to savings achieved in bus operations.",
  ];

  const carouselBenefits = [
    {
      image: benefit1,
      text: "Real time bus dispatch and control system for operators at terminals",
    },
    {
      image: benefit2,
      text: "Real time information on bus location, passenger load inside vehicles, level of crowding for the operators",
    },
    {
      image: benefit3,
      text: "Automatic generation of bus and crew schedule",
    },
    {
      image: benefit4,
      text: "Real time prediction of travel demand and travel time along a bus route at different time periods for each day.",
    },
    {
      image: benefit5,
      text: "Real time information on current route conditions, expected time of arrival at bus stops, delay and other emergency information for bus drivers through an on-board driver console",
    },
    {
      image: benefit6,
      text: "On-board surveillance system with panic button to transmit emergency information to the control room",
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-gradient-hero animate-fade-up overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4">
            Why PUBBS Transit v2.0?
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-start overflow-hidden">
          {/* Left side - Carousel */}
          <div className="relative overflow-hidden">
            <Carousel className="w-full max-w-full">
              <CarouselContent className="-ml-2 md:-ml-4">
                {carouselBenefits.map((item, index) => (
                  <CarouselItem key={index} className="pl-2 md:pl-4">
                    <div className="bg-card rounded-lg md:rounded-xl shadow-soft border border-border overflow-hidden">
                      <div className="relative w-full aspect-video bg-secondary/20 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={`Benefit ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-4 md:p-6">
                        <h3 className="text-lg md:text-xl font-semibold text-primary mb-2 md:mb-3">
                          Major Benefits:
                        </h3>
                        <p className="text-card-foreground leading-relaxed text-[18px]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious
                className="flex"
                style={{ left: 24, top: "calc(56.25% / 2)", transform: "translateY(-50%)" }}
              />
              <CarouselNext
                className="flex"
                style={{ right: 24, top: "calc(56.25% / 2)", transform: "translateY(-50%)" }}
              />
            </Carousel>
          </div>

          {/* Right side - Benefits list */}
          <div className="space-y-4 md:space-y-6 mt-4 lg:mt-0 w-full min-w-0">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-card rounded-lg md:rounded-xl p-4 md:p-6 shadow-soft border border-border flex gap-3 md:gap-4 items-start w-full"
              >
                <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-card-foreground leading-relaxed text-[18px]">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
