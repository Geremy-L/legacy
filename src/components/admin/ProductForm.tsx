import Image from "next/image";
import Link from "next/link";
import { saveProduct } from "@/app/admin/(panel)/productos/actions";
import type { Option } from "@/types";

export type ProductRow = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  fabric_id: string;
  garment_type_id: string;
  image_url: string | null;
  sizes: string[];
  is_featured: boolean;
  is_active: boolean;
};

const inputClass =
  "mt-1 w-full rounded-md border border-brand/20 bg-white px-3 py-2 outline-none focus:border-accent";

export default function ProductForm({
  fabrics,
  types,
  product,
}: {
  fabrics: Option[];
  types: Option[];
  product?: ProductRow;
}) {
  return (
    <form action={saveProduct} className="max-w-2xl space-y-5">
      {product && <input type="hidden" name="id" value={product.id} />}
      <input
        type="hidden"
        name="current_image"
        value={product?.image_url ?? ""}
      />

      <label className="block text-sm font-medium">
        Nombre
        <input
          name="name"
          required
          defaultValue={product?.name}
          className={inputClass}
        />
      </label>

      <label className="block text-sm font-medium">
        Descripción
        <textarea
          name="description"
          rows={3}
          defaultValue={product?.description ?? ""}
          className={inputClass}
        />
      </label>

      <div className="grid gap-5 sm:grid-cols-3">
        <label className="block text-sm font-medium">
          Precio (S/)
          <input
            name="price"
            type="number"
            step="0.01"
            min="0"
            required
            defaultValue={product?.price}
            className={inputClass}
          />
        </label>

        <label className="block text-sm font-medium">
          Tipo de prenda
          <select
            name="garment_type_id"
            required
            defaultValue={product?.garment_type_id ?? ""}
            className={inputClass}
          >
            <option value="" disabled>
              Elegir...
            </option>
            {types.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm font-medium">
          Tela
          <select
            name="fabric_id"
            required
            defaultValue={product?.fabric_id ?? ""}
            className={inputClass}
          >
            <option value="" disabled>
              Elegir...
            </option>
            {fabrics.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium">
        Tallas (separadas por coma)
        <input
          name="sizes"
          placeholder="S, M, L, XL  o  28, 30, 32, 34"
          defaultValue={product?.sizes.join(", ")}
          className={inputClass}
        />
      </label>

      <div>
        <p className="text-sm font-medium">Foto</p>
        {product?.image_url && (
          <div className="relative mt-2 h-40 w-32 overflow-hidden rounded-lg bg-brand/5">
            <Image
              src={product.image_url}
              alt={product.name}
              fill
              sizes="128px"
              className="object-cover"
            />
          </div>
        )}
        <input
          name="image"
          type="file"
          accept="image/*"
          className="mt-2 block text-sm"
        />
        {product?.image_url && (
          <p className="mt-1 text-xs text-brand/50">
            Si no eliges un archivo, se mantiene la foto actual.
          </p>
        )}
      </div>

      <div className="flex gap-6 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="is_featured"
            defaultChecked={product?.is_featured ?? false}
          />
          Destacado (sale en el inicio)
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="is_active"
            defaultChecked={product?.is_active ?? true}
          />
          Visible en la tienda
        </label>
      </div>

      <div className="flex items-center gap-4 pt-2">
        <button
          type="submit"
          className="rounded-full bg-brand px-8 py-3 font-semibold text-sand transition hover:bg-brand/85"
        >
          Guardar producto
        </button>
        <Link
          href="/admin/productos"
          className="text-sm text-brand/60 hover:text-accent"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}