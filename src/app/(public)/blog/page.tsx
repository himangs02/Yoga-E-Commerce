import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | YogaFlow",
  description:
    "Yoga tips, wellness advice, and mindfulness articles from our expert instructors.",
};

export default function BlogPage() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold">Blog</h1>
        <p className="mt-4 text-muted-foreground max-w-xl">
          Wellness tips, yoga techniques, and mindfulness articles to support
          your practice.
        </p>

        {/* Blog posts will be added */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="border rounded-2xl p-8 text-center text-muted-foreground">
            Blog posts coming soon
          </div>
        </div>
      </div>
    </section>
  );
}
