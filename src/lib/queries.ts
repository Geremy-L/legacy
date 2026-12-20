import { supabase } from "./supabase";
import type { Option, Product } from "@/types";

const PRODUCT_SELECT =
  "id,name,slug,description,price,image_url,sizes,is_featured,fabrics!inner(name,slug),garment_types!inner(name,slug)";

export async function getFabrics(): Promise<Option[]> {
  const { data, error } = await supabase
    .from("fabrics")
    .select("id,name,slug")
    .order("name");
  if (error) throw error;
  return data ?? [];
}

export async function getGarmentTypes(): Promise<Option[]> {
  const { data, error } = await supabase
    .from("garment_types")
    .select("id,name,slug")
    .order("name");
  if (error) throw error;
  return data ?? [];
}

export async function getProducts(
  filters: { fabric?: string; type?: string } = {}
): Promise<Product[]> {
  let query = supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (filters.fabric) query = query.eq("fabrics.slug", filters.fabric);
  if (filters.type) query = query.eq("garment_types.slug", filters.type);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as unknown as Product[];
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(8);
  if (error) throw error;
  return (data ?? []) as unknown as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_SELECT)
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw error;
  return data as unknown as Product | null;
}