"use client";

import { useCartStore, CartItem } from "@/store/useCartStore";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { addToCart as serverAddToCart } from "@/actions/cart/addToCart";
import { toast } from "sonner"; // Assuming sonner is installed for toasts (shadcn default)

export default function AddToCartButton({ program }: { program: CartItem }) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAdd = async () => {
    // Optimistic UI update
    addToCart(program);
    toast.success("Added to cart!");

    // Sync with server if logged in
    await serverAddToCart(program.id);
  };

  return (
    <Button onClick={handleAdd} className="w-full flex gap-2">
      <ShoppingCart className="w-4 h-4" />
      Add to Cart
    </Button>
  );
}
