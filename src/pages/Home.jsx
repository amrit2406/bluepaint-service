import AboutSection from "../components/home/AboutS";
import ContactUsSection from "../components/home/Contact";
import FAQSection from "../components/home/Faq";
import HeroSection from "../components/home/Hero";
import ServicesSection from "../components/home/ServiceSec";
import TestimonialSection from "../components/home/Testi";
import WhyChooseUsSection from "../components/home/Why";
import WhatsAppFloatingButton from "../components/WhatsAppFloatButton";



export const Home = () => {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <FAQSection />
      <TestimonialSection />
      <ContactUsSection />
      <WhatsAppFloatingButton />
    </main>
  );
};