"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Free",
    description: "Get started with free introductory lessons.",
    features: [
      "3 free beginner lessons",
      "Community access",
      "Basic progress tracking",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "₹999/mo",
    description: "Full access to all programs and live classes.",
    features: [
      "All programs included",
      "Live yoga classes",
      "Downloadable guides",
      "Certificates on completion",
      "Priority support",
    ],
    cta: "Get Pro",
    highlighted: true,
  },
  {
    name: "Lifetime",
    price: "₹9,999",
    description: "One-time payment, lifetime access.",
    features: [
      "Everything in Pro",
      "Lifetime access",
      "Early access to new programs",
      "1-on-1 instructor session",
      "Premium community",
    ],
    cta: "Go Lifetime",
    highlighted: false,
  },
];

export default function PricingSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Choose the plan that fits your practice. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-2xl p-8 border ${
                plan.highlighted
                  ? "border-primary bg-primary/5 shadow-lg scale-105"
                  : "bg-background"
              }`}
            >
              <h3 className="text-xl font-bold">{plan.name}</h3>
              <p className="text-3xl font-bold mt-2">{plan.price}</p>
              <p className="text-sm text-muted-foreground mt-2">
                {plan.description}
              </p>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm"
                  >
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/pricing"
                className={`block text-center mt-8 py-3 rounded-xl font-medium transition-colors ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border border-border hover:bg-muted"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
