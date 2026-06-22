import { Metadata } from "next";
import PricingSection from "@/components/home/PricingSection";

export const metadata: Metadata = {
  title: "Pricing | YogaFlow",
  description:
    "Simple, transparent pricing for YogaFlow. Choose Starter (free), Pro, or Lifetime access.",
};

export default function PricingPage() {
  return (
    <section className="py-16">
      <PricingSection />
    </section>
  );
}
