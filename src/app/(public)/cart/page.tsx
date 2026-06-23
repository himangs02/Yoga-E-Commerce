import CartSummary from "@/components/cart/CartSummary";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import CheckoutButton from "@/components/cart/CheckoutButton";
// Because we render cart items from local state, this page is better off as a Client Component,
// or we just render a skeleton and the Client component handles the list.
import CartPageClient from "./CartPageClient";

export default function CartPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-20 min-h-[70vh]">
      <h1 className="text-4xl font-bold mb-8 flex items-center gap-3">
        <ShoppingCart className="w-8 h-8" />
        Your Shopping Cart
      </h1>
      
      <CartPageClient />
    </main>
  );
}
