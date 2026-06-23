import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import { Program, Instructor } from "@prisma/client";

type ProgramWithInstructor = Program & { instructor: Instructor | null };

export default function ProgramCard({ program }: { program: ProgramWithInstructor }) {
  const cartItem = {
    id: program.id,
    title: program.title,
    price: program.price,
    thumbnailUrl: program.thumbnailUrl,
  };

  return (
    <div className="border rounded-2xl p-6 flex flex-col">
      <Link href={`/programs/${program.slug}`} className="flex-1">
        <h2 className="text-2xl font-bold hover:text-primary transition-colors">
          {program.title}
        </h2>
        <p className="mt-3 text-muted-foreground line-clamp-2">
          {program.description}
        </p>
        <p className="mt-4 text-sm font-medium">
          Duration: {program.durationDays} Days
        </p>
        <p className="text-2xl font-bold mt-4">
          ₹{program.price}
        </p>
        <p className="mt-2 text-sm text-gray-500">
          Instructor: {program.instructor?.name || "TBA"}
        </p>
      </Link>
      
      <div className="mt-6">
        <AddToCartButton program={cartItem} />
      </div>
    </div>
  );
}
