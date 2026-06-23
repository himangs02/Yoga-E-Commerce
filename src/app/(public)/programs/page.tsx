import { prisma } from "@/lib/prisma";

export default async function ProgramsPage() {
  const programs = await prisma.program.findMany({
    include: {
      instructor: true,
    },
  });

  return (
    <main className="max-w-7xl mx-auto px-6 py-20">
      <h1 className="text-5xl font-bold mb-4">
        All Programs
      </h1>

      <p className="text-gray-600 mb-12">
        Structured yoga courses designed for every level and goal.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {programs.map((program) => (
          <div
            key={program.id}
            className="border rounded-2xl p-6"
          >
            <h2 className="text-2xl font-bold">
              {program.title}
            </h2>

            <p className="mt-3">
              {program.description}
            </p>

            <p className="mt-4">
              Duration: {program.durationDays} Days
            </p>

            <p className="text-2xl font-bold mt-4">
              ₹{program.price}
            </p>

            <p className="mt-2 text-gray-500">
              Instructor: {program.instructor?.name}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}