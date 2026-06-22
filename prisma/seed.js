const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const category = await prisma.category.findFirst();

  await prisma.product.createMany({
    data: [
      {
        title: "Premium Yoga Mat",
        slug: "premium-yoga-mat",
        description: "Eco friendly yoga mat",
        price: 1999,
        stock: 20,
        image: "/products/mat.jpg",
        categoryId: category.id,
      },
      {
        title: "Yoga Block",
        slug: "yoga-block",
        description: "Cork yoga block",
        price: 799,
        stock: 30,
        image: "/products/block.jpg",
        categoryId: category.id,
      },
    ],
  });
}

main();