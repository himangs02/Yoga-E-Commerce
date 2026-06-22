import Hero from "@/components/home/Hero";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import PopularPrograms from "@/components/home/PopularPrograms";
import FeaturedInstructor from "@/components/home/FeaturedInstructor";
import Testimonials from "@/components/home/Testimonials";
import PricingSection from "@/components/home/PricingSection";
import FAQ from "@/components/home/FAQ";
import Newsletter from "@/components/home/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <PopularPrograms />
      <FeaturedInstructor />
      <Testimonials />
      <PricingSection />
      <FAQ />
      <Newsletter />
    </>
  );
}
