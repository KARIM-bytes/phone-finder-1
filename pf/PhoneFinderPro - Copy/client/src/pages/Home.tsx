import HeroSection from "@/components/sections/HeroSection";
import HowItWorksSection from "@/components/sections/HowItWorksSection";
import ContactSection from "@/components/sections/ContactSection";

const Home = () => {
  return (
    <div className="purple-gradient-bg">
      <HeroSection />
      <HowItWorksSection />
      <ContactSection />
    </div>
  );
};

export default Home;
