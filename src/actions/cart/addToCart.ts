"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export async function addToCart(programId: string) {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return { success: false, message: "Must be logged in to sync cart." };
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { cart: true },
  });

  if (!user) return { success: false, message: "User not found." };

  let cartId = user.cart?.id;

  if (!cartId) {
    const newCart = await prisma.cart.create({
      data: { userId: user.id },
    });
    cartId = newCart.id;
  }

  try {
    await prisma.cartItem.create({
      data: {
        cartId,
        programId,
      },
    });
    revalidatePath("/cart");
    return { success: true };
  } catch (error) {
    // Unique constraint failed implies it's already in the cart
    return { success: false, message: "Program already in cart." };
  }
}
