"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import crypto from "crypto";

export async function verifyPayment({
  razorpay_order_id,
  razorpay_payment_id,
  razorpay_signature,
  programIds,
  amountCents,
}: {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
  programIds: string[];
  amountCents: number;
}) {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return { success: false, message: "Unauthorized" };
  }

  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return { success: false, message: "Secret missing" };

  // Verify Signature
  const generatedSignature = crypto
    .createHmac("sha256", secret)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");

  if (generatedSignature !== razorpay_signature) {
    return { success: false, message: "Invalid signature" };
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) return { success: false, message: "User not found" };

  try {
    // Process Enrollments
    for (const programId of programIds) {
      // Create Enrollment
      const enrollment = await prisma.enrollment.upsert({
        where: {
          userId_programId: {
            userId: user.id,
            programId: programId,
          },
        },
        update: { status: "ACTIVE" },
        create: {
          userId: user.id,
          programId: programId,
          status: "ACTIVE",
        },
      });

      // Log Payment
      await prisma.payment.create({
        data: {
          razorpayId: razorpay_payment_id,
          amountCents: Math.round(amountCents / programIds.length), // Approx split
          status: "SUCCESS",
          userId: user.id,
          enrollmentId: enrollment.id,
        },
      });
    }

    return { success: true };
  } catch (error) {
    console.error("Verification error:", error);
    return { success: false, message: "Failed to process enrollment" };
  }
}
