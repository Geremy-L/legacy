"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";

export default function AddToCart({ product }: { product: Product }) {
  const { addItem } = useCart();
  const hasSizes = product.sizes.length > 0;

  const [size, setSize] = useState(hasSizes ? "" : "Única");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");

  function handleAdd() {
    if (!size) {
      setError("Elige una talla");
      return;
    }
    setError("");
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        price: product.price,
        image_url: product.image_url,
        size,
      },
      quantity
    );
    setAdded(true);
  }

  return (
    <div className="mt-6 space-y-6">
      {hasSizes && (
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wide">
            Talla
          </h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSize(s);
                  setError("");
                  setAdded(false);
                }}
                className={`rounded-md border px-3 py-1 text-sm transition ${
                  size === s
                    ? "border-brand bg-brand text-sand"
                    : "border-brand/20 hover:border-accent"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wide">
          Cantidad
        </h2>
        <div className="mt-2 inline-flex items-center rounded-md border border-brand/20">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-1 text-lg hover:text-accent"
            aria-label="Restar"
          >
            −
          </button>
          <span className="min-w-8 text-center">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-1 text-lg hover:text-accent"
            aria-label="Sumar"
          >
            +
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleAdd}
          className="rounded-full bg-brand px-8 py-3 font-semibold text-sand transition hover:bg-brand/85"
        >
          Agregar a la bolsa
        </button>

        {added && (
          <span className="text-sm text-brand/70">
            ✓ Agregado.{" "}
            <Link href="/carrito" className="text-accent underline">
              Ver bolsa
            </Link>
          </span>
        )}
      </div>
    </div>
  );
}