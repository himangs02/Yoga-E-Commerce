"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    program: "15-Day Beginner Yoga",
    quote: "I never thought I could stick to a yoga routine, but this program made it so easy. The structured lessons are perfect for beginners.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    program: "30-Day Weight Loss",
    quote: "Lost 6 kg in 30 days! The combination of yoga flows and dietary tips was exactly what I needed to kickstart my fitness journey.",
    rating: 5,
  },
  {
    name: "Ananya Desai",
    program: "21-Day Flexibility",
    quote: "My flexibility has improved dramatically. I can finally touch my toes! The progress tracking kept me motivated every single day.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Student Success Stories</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Real transformations from our community of practitioners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-background border rounded-2xl p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 text-amber-500 fill-amber-500"
                  />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonial.program}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
