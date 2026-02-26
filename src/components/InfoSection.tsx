import { Target, Database } from "lucide-react";

const InfoSection = () => {
  return (
    <section id="resources" className="py-12 md:py-20 bg-background animate-fade-up animation-delay-200 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6 md:gap-12">
          <div className="bg-gradient-card rounded-xl md:rounded-2xl p-6 md:p-8 shadow-soft border border-border">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 md:mb-6">
              <Target className="h-6 w-6 md:h-7 md:w-7 text-primary" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 md:mb-4">
              Bus Service Planning and Operation Software
            </h3>
            <div className="space-y-3 md:space-y-4 text-muted-foreground text-sm md:text-base">
              <p className="flex items-start gap-2">
                <span className="text-primary mt-1 text-base md:text-lg">•</span>
                <span>Bus operators' profit and operation efficiency</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Comfort and convenience of public bus transport users</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Customizable as per regional and local context and goals</span>
              </p>
            </div>
          </div>

          <div className="bg-gradient-card rounded-xl md:rounded-2xl p-6 md:p-8 shadow-soft border border-border">
            <div className="w-12 h-12 md:w-14 md:h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-4 md:mb-6">
              <Database className="h-6 w-6 md:h-7 md:w-7 text-accent" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 md:mb-4">
              Extensive Dataset Predictions
            </h3>
            <div className="space-y-4 text-muted-foreground">
              <p className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Bus and crew schedules</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>Fleet size and Service frequency</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-accent mt-1">•</span>
                <span>
                  Long and short term travel demand assessment in the most convenient and automated
                  manner
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;
