import ProductForm from "@/components/admin/ProductForm";
import { getFabrics, getGarmentTypes } from "@/lib/queries";

export default async function NuevoProductoPage() {
  const [fabrics, types] = await Promise.all([
    getFabrics(),
    getGarmentTypes(),
  ]);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Nuevo producto</h1>
      <ProductForm fabrics={fabrics} types={types} />
    </div>
  );
}