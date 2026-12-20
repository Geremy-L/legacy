import ProductCard from "@/components/ProductCard";
import ProductFilters from "@/components/ProductFilters";
import { getFabrics, getGarmentTypes, getProducts } from "@/lib/queries";

type Props = {
  searchParams: Promise<{ fabric?: string; type?: string }>;
};

export default async function TiendaPage({ searchParams }: Props) {
  const { fabric, type } = await searchParams;

  const [fabrics, types, products] = await Promise.all([
    getFabrics(),
    getGarmentTypes(),
    getProducts({ fabric, type }),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Tienda</h1>

      <div className="mt-6">
        <ProductFilters
          fabrics={fabrics}
          types={types}
          selected={{ fabric, type }}
        />
      </div>

      {products.length === 0 ? (
        <p className="mt-12 text-brand/60">
          No hay productos con esos filtros.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}