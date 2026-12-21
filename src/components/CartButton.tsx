"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartButton() {
  const { count, ready } = useCart();

  return (
    <Link
      href="/carrito"
      className="rounded-full bg-brand px-4 py-2 text-sm font-medium text-sand transition hover:bg-brand/85"
    >
      Mi bolsa ({ready ? count : 0})
    </Link>
  );
}