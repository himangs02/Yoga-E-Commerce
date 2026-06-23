"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { revalidatePath } from "next/cache";

export async function clearCart() {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return { success: false, message: "Must be logged in to sync cart." };
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { cart: true },
  });

  if (!user || !user.cart) return { success: false };

  try {
    await prisma.cartItem.deleteMany({
      where: {
        cartId: user.cart.id,
      },
    });
    revalidatePath("/cart");
    return { success: true };
  } catch (error) {
    return { success: false, message: "Failed to clear cart." };
  }
}
