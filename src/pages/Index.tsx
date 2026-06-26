import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BestBumSection from "@/components/BestBumSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <WhatsAppButton />
      <Navbar />
      <HeroSection />
      <BestBumSection />
      <ServicesSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
