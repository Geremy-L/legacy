import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/producto/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-brand/5">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-brand/40">
            Sin foto
          </div>
        )}
      </div>
      <p className="mt-3 text-xs uppercase tracking-wide text-accent">
        {product.garment_types.name} · {product.fabrics.name}
      </p>
      <h3 className="mt-1 font-semibold">{product.name}</h3>
      <p className="text-brand/70">{formatPrice(product.price)}</p>
    </Link>
  );
}