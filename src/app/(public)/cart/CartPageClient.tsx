"use client";

import { useCartStore } from "@/store/useCartStore";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import CartSummary from "@/components/cart/CartSummary";
import CheckoutButton from "@/components/cart/CheckoutButton";
import Link from "next/link";
import { removeFromCart as serverRemove } from "@/actions/cart/removeFromCart";

export default function CartPageClient() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const handleRemove = async (id: string) => {
    removeFromCart(id);
    await serverRemove(id);
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-20 border rounded-2xl bg-muted/20">
        <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-muted-foreground mb-8">Looks like you haven't added any programs to your cart yet.</p>
        <Button asChild size="lg">
          <Link href="/programs">Browse Programs</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-6">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between items-center border rounded-2xl p-6 bg-card">
            <div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-2xl font-bold text-primary mt-2">₹{item.price}</p>
            </div>
            <Button variant="ghost" onClick={() => handleRemove(item.id)} className="text-destructive hover:text-destructive hover:bg-destructive/10">
              <Trash2 className="w-5 h-5 mr-2" />
              Remove
            </Button>
          </div>
        ))}
      </div>
      <div>
        <CartSummary />
        <CheckoutButton />
      </div>
    </div>
  );
}
