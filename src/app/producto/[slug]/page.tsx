import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/queries";
import { formatPrice } from "@/lib/format";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProductoPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <Link href="/tienda" className="text-sm text-brand/60 hover:text-accent">
        ← Volver a la tienda
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-brand/5">
          {product.image_url ? (
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-brand/40">
              Sin foto
            </div>
          )}
        </div>

        <div>
          <p className="text-xs uppercase tracking-wide text-accent">
            {product.garment_types.name} · {product.fabrics.name}
          </p>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-2xl">{formatPrice(product.price)}</p>

          {product.description && (
            <p className="mt-6 text-brand/70">{product.description}</p>
          )}

          {product.sizes.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide">
                Tallas
              </h2>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-brand/20 px-3 py-1 text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            disabled
            className="mt-8 w-full cursor-not-allowed rounded-full bg-brand/40 px-8 py-3 font-semibold text-sand md:w-auto"
          >
            Agregar a la bolsa (Fase 3)
          </button>
        </div>
      </div>
    </div>
  );
}