"use client";

import { useCartStore } from "@/store/useCartStore";

export default function CartSummary() {
  const items = useCartStore((state) => state.items);
  const total = useCartStore((state) => state.getTotal());

  if (items.length === 0) return null;

  return (
    <div className="border rounded-2xl p-6 bg-muted/30">
      <h3 className="text-xl font-bold mb-4">Order Summary</h3>
      <div className="space-y-3 mb-6">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span>{item.title}</span>
            <span className="font-medium">₹{item.price}</span>
          </div>
        ))}
      </div>
      <div className="border-t pt-4 flex justify-between font-bold text-lg">
        <span>Total</span>
        <span>₹{total}</span>
      </div>
    </div>
  );
}
