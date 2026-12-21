import { createClient } from "@/lib/supabase/server";

async function count(table: string) {
  const supabase = await createClient();
  const { count } = await supabase
    .from(table)
    .select("*", { count: "exact", head: true });
  return count ?? 0;
}

export default async function AdminHome() {
  const [products, fabrics, types] = await Promise.all([
    count("products"),
    count("fabrics"),
    count("garment_types"),
  ]);

  const cards = [
    { label: "Productos", value: products },
    { label: "Telas", value: fabrics },
    { label: "Tipos de prenda", value: types },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Panel de administración</h1>
      <p className="mt-1 text-brand/60">Resumen de tu catálogo.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl bg-white/60 p-6">
            <p className="text-sm text-brand/60">{c.label}</p>
            <p className="mt-1 text-3xl font-bold">{c.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}