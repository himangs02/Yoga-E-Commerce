"use client";

import { motion } from "framer-motion";
import { Shield, Users, Trophy, Video } from "lucide-react";

const reasons = [
  {
    icon: Video,
    title: "Expert-Led Video Lessons",
    description:
      "Learn from certified yoga instructors with years of teaching experience.",
  },
  {
    icon: Users,
    title: "Supportive Community",
    description:
      "Join thousands of practitioners on their wellness journey together.",
  },
  {
    icon: Trophy,
    title: "Earn Certificates",
    description:
      "Complete programs and receive certificates to mark your achievements.",
  },
  {
    icon: Shield,
    title: "Learn at Your Pace",
    description:
      "Access lessons anytime, anywhere. Track your progress and resume where you left off.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">Why Choose YogaFlow</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Everything you need to build a consistent yoga practice and
            transform your life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary mb-5">
                <reason.icon className="h-6 w-6" />
              </div>
              <h3 className="font-bold text-lg mb-2">{reason.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
