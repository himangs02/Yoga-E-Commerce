"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          Start your journey today
        </span>

        <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
          Transform Your Body & Mind{" "}
          <span className="text-primary">Through Yoga</span>
        </h1>

        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Expert-led programs for every level. Build strength, improve
          flexibility, and find inner peace with structured courses designed
          by world-class yoga instructors.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/programs"
            className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Explore Programs
          </Link>
          <Link
            href="/pricing"
            className="px-8 py-4 rounded-xl border border-border font-medium hover:bg-muted transition-colors"
          >
            View Pricing
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
