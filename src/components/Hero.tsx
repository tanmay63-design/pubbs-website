import { Button } from "@/components/ui/button";

const Hero = () => {
  return (
    <section id="home" className="flex flex-col items-center justify-center min-h-[80vh] pt-20 md:pt-32 pb-8 md:pb-20 bg-gradient-hero animate-fade-up overflow-hidden">
      {/* Centered Content */}
      <div className="flex flex-col items-center justify-center w-full px-4 sm:px-6 lg:px-8 text-center space-y-5 md:space-y-6">
        <div className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary rounded-full">
          <span className="text-secondary-foreground font-semibold text-sm sm:text-base">PUBBS Transit v2.0</span>
        </div>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight drop-shadow-lg mx-auto text-center">
          <span className="block md:whitespace-nowrap">Integrated Planning and Operation Software</span>
          <span className="block md:whitespace-nowrap">for Bus Transit Operators</span>
        </h1>
        <div className="flex justify-center items-center w-full sm:w-auto">
          <a href="#contact">
            <Button size="lg" className="w-full sm:w-auto text-sm sm:text-base bg-primary hover:bg-primary-dark text-primary-foreground">
              Request for Demo
            </Button>
          </a>
        </div>
      </div>
      {/* Video Below Content */}
      <div className="flex items-center justify-center w-full mt-10 md:mt-14 px-2 sm:px-0">
        <div className="w-full max-w-2xl md:max-w-4xl lg:max-w-5xl aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/6DS5ctJYIFI?si=8A3WzW0CGjAmQ8qV"
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
