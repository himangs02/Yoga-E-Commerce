import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Instructors | YogaFlow",
  description:
    "Meet our world-class yoga instructors. Certified professionals with years of experience in Hatha, Vinyasa, Meditation, and more.",
};

export default function InstructorsPage() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold">Our Instructors</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          Learn from certified yoga professionals who are passionate about
          helping you grow.
        </p>

        {/* Instructor grid will be populated from database */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="border rounded-2xl p-8 text-center text-muted-foreground">
            Instructors will be loaded from database
          </div>
        </div>
      </div>
    </section>
  );
}
