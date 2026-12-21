"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function CarritoPage() {
  const { items, ready, total, updateQuantity, removeItem, clear } = useCart();
  const [name, setName] = useState("");

  if (!ready) {
    return <div className="mx-auto max-w-4xl px-4 py-12">Cargando...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <h1 className="text-3xl font-bold">Tu bolsa</h1>
        <p className="mt-4 text-brand/60">Tu bolsa está vacía.</p>
        <Link
          href="/tienda"
          className="mt-6 inline-block rounded-full bg-brand px-8 py-3 font-semibold text-sand transition hover:bg-brand/85"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="flex items-end justify-between">
        <h1 className="text-3xl font-bold">Tu bolsa</h1>
        <button
          type="button"
          onClick={clear}
          className="text-sm text-brand/60 hover:text-accent"
        >
          Vaciar bolsa
        </button>
      </div>

      <ul className="mt-8 divide-y divide-brand/10">
        {items.map((item) => (
          <li key={item.key} className="flex gap-4 py-5">
            <Link
              href={`/producto/${item.slug}`}
              className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-brand/5"
            >
              {item.image_url ? (
                <Image
                  src={item.image_url}
                  alt={item.name}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-brand/40">
                  Sin foto
                </div>
              )}
            </Link>

            <div className="flex flex-1 flex-col justify-between">
              <div>
                <Link
                  href={`/producto/${item.slug}`}
                  className="font-semibold hover:text-accent"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-brand/60">Talla: {item.size}</p>
                <p className="text-sm text-brand/60">
                  {formatPrice(item.price)} c/u
                </p>
              </div>

              <div className="flex items-center justify-between">
                <div className="inline-flex items-center rounded-md border border-brand/20">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, item.quantity - 1)}
                    className="px-3 py-1 hover:text-accent"
                    aria-label="Restar"
                  >
                    −
                  </button>
                  <span className="min-w-8 text-center">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.key, item.quantity + 1)}
                    className="px-3 py-1 hover:text-accent"
                    aria-label="Sumar"
                  >
                    +
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    className="text-sm text-brand/50 hover:text-red-600"
                  >
                    Quitar
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 rounded-xl bg-white/60 p-6">
        <div className="flex items-center justify-between text-xl font-bold">
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>

        <label className="mt-6 block text-sm font-medium">
          Tu nombre (opcional)
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Juan Pérez"
            className="mt-1 w-full rounded-md border border-brand/20 bg-white px-3 py-2 outline-none focus:border-accent"
          />
        </label>

        <a
          href={buildWhatsAppUrl(items, total, name)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block rounded-full bg-[#25D366] px-8 py-3 text-center font-semibold text-white transition hover:opacity-90"
        >
          Enviar pedido por WhatsApp
        </a>
        <p className="mt-3 text-center text-xs text-brand/50">
          Se abrirá WhatsApp con tu pedido listo para enviar.
        </p>
      </div>
    </div>
  );
}