import Header from "@/components/Header";
import Footer from "@/components/Footer";

const CaseStudy = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header />
      <main className="pt-24 md:pt-32">
        <section className="py-12 md:py-20 overflow-hidden bg-gradient-hero animate-fade-up">
          <div className="container mx-auto px-4 md:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8">
                Case Studies
              </h1>
              <p className="text-card-foreground leading-relaxed">
                Discover real-world implementations and success stories from transit operators using
                PUBBS Transit.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudy;
