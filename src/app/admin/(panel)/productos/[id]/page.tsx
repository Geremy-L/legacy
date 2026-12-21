import { notFound } from "next/navigation";
import ProductForm, { type ProductRow } from "@/components/admin/ProductForm";
import { createClient } from "@/lib/supabase/server";
import { getFabrics, getGarmentTypes } from "@/lib/queries";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditarProductoPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: product }, fabrics, types] = await Promise.all([
    supabase.from("products").select("*").eq("id", id).maybeSingle(),
    getFabrics(),
    getGarmentTypes(),
  ]);

  if (!product) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Editar producto</h1>
      <ProductForm
        fabrics={fabrics}
        types={types}
        product={product as ProductRow}
      />
    </div>
  );
}