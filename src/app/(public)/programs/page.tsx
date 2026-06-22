import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Programs | YogaFlow",
  description:
    "Browse our complete collection of yoga programs — from beginner foundations to advanced flexibility, weight loss, and meditation.",
};

export default function ProgramsPage() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold">All Programs</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          Structured yoga courses designed for every level and goal.
        </p>

        {/* Program grid will be populated from database */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="border rounded-2xl p-8 text-center text-muted-foreground">
            Programs will be loaded from database
          </div>
        </div>
      </div>
    </section>
  );
}
