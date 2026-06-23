import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Clock, BookOpen } from "lucide-react";
import Link from "next/link";
import AddToCartButton from "@/components/programs/AddToCartButton";
import { Button } from "@/components/ui/button";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = await prisma.program.findUnique({
    where: { slug },
    select: { title: true, description: true },
  });

  if (!program) return { title: "Program Not Found" };

  return {
    title: `${program.title} | YogaFlow`,
    description: program.description,
  };
}

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;

  const program = await prisma.program.findUnique({
    where: { slug },
    include: {
      instructor: true,
      lessons: { orderBy: { orderIndex: "asc" } },
      _count: { select: { enrollments: true } },
    },
  });

  if (!program) return notFound();

  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Thumbnail */}
          <div className="rounded-2xl overflow-hidden">
            {program.thumbnailUrl ? (
              <img
                src={program.thumbnailUrl}
                alt={program.title}
                className="w-full h-[400px] object-cover"
              />
            ) : (
              <div className="w-full h-[400px] bg-muted flex items-center justify-center text-muted-foreground">
                No thumbnail
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <h1 className="text-4xl font-bold">{program.title}</h1>

            {program.instructor && (
              <p className="mt-2 text-muted-foreground">
                by {program.instructor.name}
              </p>
            )}

            <p className="mt-6 text-muted-foreground leading-relaxed">
              {program.description}
            </p>

            <div className="flex items-center gap-6 mt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {program.durationDays} Days
              </span>
              <span className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                {program.lessons.length} Lessons
              </span>
            </div>

            <p className="mt-6 text-3xl font-bold">₹{program.price}</p>

            <p className="mt-2 text-sm text-muted-foreground">
              {program._count.enrollments.toLocaleString()} students enrolled
            </p>

            <div className="mt-8 flex items-center gap-4">
              <AddToCartButton 
                program={{
                  id: program.id,
                  title: program.title,
                  price: program.price,
                  thumbnailUrl: program.thumbnailUrl
                }} 
              />
              <Button asChild variant="secondary" className="w-full flex gap-2">
                <Link href="/cart">Go to Cart</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Lesson List */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6">Program Lessons</h2>
          <div className="space-y-3">
            {program.lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="flex items-center gap-4 p-4 border rounded-xl"
              >
                <span className="text-sm font-bold text-muted-foreground w-8">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <p className="font-medium">{lesson.title}</p>
                  {lesson.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {lesson.description}
                    </p>
                  )}
                </div>
                <span className="text-sm text-muted-foreground">
                  {Math.floor(lesson.durationSec / 60)} min
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
