"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ShoppingCart, Trash2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import CheckoutButton from "./CheckoutButton";
import { removeFromCart as serverRemove } from "@/actions/cart/removeFromCart";

export default function CartDrawer() {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const count = useCartStore((state) => state.getItemCount());
  const total = useCartStore((state) => state.getTotal());

  const handleRemove = async (id: string) => {
    removeFromCart(id);
    await serverRemove(id);
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="relative">
          <ShoppingCart className="w-5 h-5" />
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {count}
            </span>
          )}
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your Cart ({count})</SheetTitle>
        </SheetHeader>
        <div className="mt-8 space-y-4 h-[calc(100vh-250px)] overflow-y-auto">
          {items.length === 0 ? (
            <p className="text-muted-foreground text-center mt-10">Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex justify-between items-center border-b pb-4">
                <div>
                  <h4 className="font-medium text-sm">{item.title}</h4>
                  <p className="text-muted-foreground text-sm mt-1">₹{item.price}</p>
                </div>
                <Button variant="ghost" size="icon" onClick={() => handleRemove(item.id)}>
                  <Trash2 className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ))
          )}
        </div>
        {items.length > 0 && (
          <div className="absolute bottom-0 left-0 right-0 p-6 bg-background border-t">
            <div className="flex justify-between font-bold mb-4">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
            <CheckoutButton />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
