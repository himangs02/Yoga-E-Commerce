"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, Star } from "lucide-react";

const programs = [
  {
    title: "15-Day Beginner Yoga",
    slug: "15-day-beginner-yoga",
    duration: "15 Days",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
    rating: 4.9,
    students: 2400,
  },
  {
    title: "30-Day Weight Loss",
    slug: "30-day-weight-loss",
    duration: "30 Days",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
    rating: 4.8,
    students: 1850,
  },
  {
    title: "21-Day Flexibility",
    slug: "21-day-flexibility",
    duration: "21 Days",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
    rating: 4.9,
    students: 3100,
  },
  {
    title: "Meditation Essentials",
    slug: "meditation-essentials",
    duration: "14 Days",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    rating: 4.7,
    students: 1200,
  },
];

export default function PopularPrograms() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">Popular Programs</h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Structured courses designed to help you achieve your wellness goals
            at your own pace.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/programs/${program.slug}`}>
                <div className="group border rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="h-52 overflow-hidden">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-lg">{program.title}</h3>

                    <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {program.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                        {program.rating}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-muted-foreground">
                      {program.students.toLocaleString()} students enrolled
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/programs"
            className="inline-block px-8 py-3 border border-border rounded-xl font-medium hover:bg-muted transition-colors"
          >
            View All Programs
          </Link>
        </div>
      </div>
    </section>
  );
}
