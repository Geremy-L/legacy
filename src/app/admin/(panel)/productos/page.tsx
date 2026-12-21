import Image from "next/image";
import Link from "next/link";
import DeleteButton from "@/components/admin/DeleteButton";
import { createClient } from "@/lib/supabase/server";
import { formatPrice } from "@/lib/format";
import { deleteProduct } from "./actions";

type Row = {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  is_active: boolean;
  is_featured: boolean;
  fabrics: { name: string };
  garment_types: { name: string };
};

export default async function ProductosAdminPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select(
      "id,name,price,image_url,is_active,is_featured,fabrics(name),garment_types(name)"
    )
    .order("created_at", { ascending: false });

  if (error) throw error;
  const products = (data ?? []) as unknown as Row[];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Productos</h1>
        <Link
          href="/admin/productos/nuevo"
          className="rounded-full bg-brand px-6 py-2 text-sm font-semibold text-sand transition hover:bg-brand/85"
        >
          + Nuevo producto
        </Link>
      </div>

      {products.length === 0 ? (
        <p className="mt-8 text-brand/60">Aún no hay productos.</p>
      ) : (
        <ul className="mt-6 divide-y divide-brand/10">
          {products.map((p) => (
            <li key={p.id} className="flex items-center gap-4 py-4">
              <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-brand/5">
                {p.image_url ? (
                  <Image
                    src={p.image_url}
                    alt={p.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-[10px] text-brand/40">
                    Sin foto
                  </div>
                )}
              </div>

              <div className="flex-1">
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-brand/60">
                  {p.garment_types.name} · {p.fabrics.name} ·{" "}
                  {formatPrice(p.price)}
                </p>
                <div className="mt-1 flex gap-2 text-xs">
                  {!p.is_active && (
                    <span className="rounded bg-red-100 px-2 py-0.5 text-red-700">
                      Oculto
                    </span>
                  )}
                  {p.is_featured && (
                    <span className="rounded bg-accent/20 px-2 py-0.5 text-brand">
                      Destacado
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href={`/admin/productos/${p.id}`}
                  className="text-sm hover:text-accent"
                >
                  Editar
                </Link>
                <form action={deleteProduct}>
                  <input type="hidden" name="id" value={p.id} />
                  <DeleteButton />
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}