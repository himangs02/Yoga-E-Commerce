import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CheckoutButton({ disabled }: { disabled?: boolean }) {
  return (
    <Button asChild className="w-full mt-6" disabled={disabled}>
      <Link href="/checkout">Proceed to Checkout</Link>
    </Button>
  );
}
