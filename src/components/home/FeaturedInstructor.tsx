"use client";

import { motion } from "framer-motion";

export default function FeaturedInstructor() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"
              alt="Featured Instructor"
              className="w-full h-[400px] object-cover"
            />
          </div>

          <div>
            <span className="text-sm font-medium text-primary mb-2 block">
              Featured Instructor
            </span>
            <h2 className="text-4xl font-bold">
              Learn from the Best
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our lead instructor brings over 15 years of experience in
              Hatha, Vinyasa, and Meditation. With certifications from the
              Yoga Alliance and a passion for holistic wellness, every
              lesson is crafted to guide you safely through your practice.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold">15+</p>
                <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold">5K+</p>
                <p className="text-sm text-muted-foreground mt-1">Students Taught</p>
              </div>
              <div>
                <p className="text-3xl font-bold">200+</p>
                <p className="text-sm text-muted-foreground mt-1">Video Lessons</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
