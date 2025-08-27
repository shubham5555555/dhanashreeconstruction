import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/sections/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import HeroBanner from "@/components/sections/HeroBannerSection";
import TestimonialCarousel from "@/components/sections/TestimonialCarousel";
import FAQSection from "@/components/sections/FAQsection";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <HeroBanner/>
      <WhyChooseUs />
      <TestimonialCarousel />
      <FAQSection/>
    </Layout>
  );
};

export default Index;
