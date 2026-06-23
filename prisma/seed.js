
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const instructor = await prisma.instructor.create({
    data: {
      name: "Sarah Sharma",
      slug: "sarah-sharma",
      speciality: "Weight Loss Yoga",
      bio: "Certified yoga instructor with 10 years experience.",
    },
  });

  await prisma.program.createMany({
    data: [
      {
        title: "15 Day Beginner Yoga",
        slug: "15-day-beginner-yoga",
        description: "Perfect for beginners starting yoga.",
        type: "BEGINNER_15",
        difficulty: "BEGINNER",
        durationDays: 15,
        price: 999,
        instructorId: instructor.id,
      },
      {
        title: "30 Day Weight Loss Yoga",
        slug: "30-day-weight-loss-yoga",
        description: "Burn fat and improve flexibility.",
        type: "WEIGHT_LOSS_30",
        difficulty: "INTERMEDIATE",
        durationDays: 30,
        price: 1499,
        instructorId: instructor.id,
      },
      {
        title: "21 Day Flexibility Challenge",
        slug: "21-day-flexibility-challenge",
        description: "Improve flexibility and mobility.",
        type: "FLEXIBILITY_21",
        difficulty: "BEGINNER",
        durationDays: 21,
        price: 1199,
        instructorId: instructor.id,
      },
    ],
  });

  console.log("Seed completed");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
