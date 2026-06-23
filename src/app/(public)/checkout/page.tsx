"use client";

import { useCartStore } from "@/store/useCartStore";
import { createOrder } from "@/actions/checkout/createOrder";
import { verifyPayment } from "@/actions/checkout/verifyPayment";
import { clearCart as serverClearCart } from "@/actions/cart/clearCart";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import Script from "next/script";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());
  const clearCart = useCartStore((state) => state.clearCart);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);

    try {
      // 1. Create order on server
      const { success, orderId, message } = await createOrder(total);
      if (!success || !orderId) {
        toast.error(message || "Failed to initiate checkout");
        setLoading(false);
        return;
      }

      // 2. Initialize Razorpay Checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, 
        amount: total * 100,
        currency: "INR",
        name: "YogaFlow",
        description: "Program Enrollment",
        order_id: orderId,
        handler: async function (response: any) {
          // 3. Verify Payment on server
          const result = await verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            programIds: items.map(item => item.id),
            amountCents: total * 100,
          });

          if (result.success) {
            toast.success("Payment Successful! Welcome to the programs.");
            clearCart();
            await serverClearCart();
            router.push("/dashboard");
          } else {
            toast.error(result.message || "Payment verification failed.");
          }
        },
        theme: { color: "#000000" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response: any) {
        toast.error(response.error.description || "Payment failed");
      });
      rzp.open();
    } catch (error) {
      toast.error("Checkout process encountered an error.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
      </div>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <main className="max-w-3xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>
        
        <div className="border rounded-2xl p-6 bg-card mb-8 space-y-4">
          <h2 className="text-xl font-bold border-b pb-4">Order Details</h2>
          {items.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>{item.title}</span>
              <span className="font-medium">₹{item.price}</span>
            </div>
          ))}
          <div className="flex justify-between border-t pt-4 text-xl font-bold">
            <span>Total to Pay</span>
            <span>₹{total}</span>
          </div>
        </div>

        <Button onClick={handleCheckout} disabled={loading} size="lg" className="w-full text-lg h-14">
          {loading ? "Processing..." : `Pay ₹${total}`}
        </Button>
      </main>
    </>
  );
}
