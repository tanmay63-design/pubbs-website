import FeatureStackSection from "@/components/FeatureStackSection";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LogoBar from "@/components/LogoBar";
import SliderSection from "@/components/SliderSection";
import InfoSection from "@/components/InfoSection";
import WhySection from "@/components/WhySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <LogoBar />
        <SliderSection />
        <InfoSection />
        <FeatureStackSection />
        <WhySection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
