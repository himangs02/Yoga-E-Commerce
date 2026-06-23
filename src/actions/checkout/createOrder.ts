"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import Razorpay from "razorpay";

export async function createOrder(amount: number) {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return { success: false, message: "Unauthorized" };
  }

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return { success: false, message: "Razorpay credentials not configured." };
  }

  const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  try {
    const order = await razorpay.orders.create({
      amount: amount * 100, // Convert to paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error("Order creation failed:", error);
    return { success: false, message: "Failed to create order." };
  }
}
