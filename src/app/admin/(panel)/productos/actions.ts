"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/slug";

type Supabase = Awaited<ReturnType<typeof createClient>>;

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");
  return supabase;
}

async function uploadImage(supabase: Supabase, file: File) {
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from("products")
    .upload(path, file, { contentType: file.type });
  if (error) throw new Error(`No se pudo subir la imagen: ${error.message}`);

  return supabase.storage.from("products").getPublicUrl(path).data.publicUrl;
}

export async function saveProduct(formData: FormData) {
  const supabase = await requireUser();

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const price = Number(formData.get("price"));
  const fabric_id = String(formData.get("fabric_id") ?? "");
  const garment_type_id = String(formData.get("garment_type_id") ?? "");
  const sizes = String(formData.get("sizes") ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const is_featured = formData.get("is_featured") === "on";
  const is_active = formData.get("is_active") === "on";

  if (!name || !fabric_id || !garment_type_id || !(price > 0)) {
    throw new Error("Completa nombre, precio, tela y tipo de prenda.");
  }

  // Foto: si suben una nueva se reemplaza; si no, se conserva la actual
  let image_url = String(formData.get("current_image") ?? "") || null;
  const file = formData.get("image");
  if (file instanceof File && file.size > 0) {
    image_url = await uploadImage(supabase, file);
  }

  const fields = {
    name,
    description: description || null,
    price,
    fabric_id,
    garment_type_id,
    sizes,
    is_featured,
    is_active,
    image_url,
  };

  if (id) {
    const { error } = await supabase.from("products").update(fields).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const slug = `${slugify(name)}-${Math.random().toString(36).slice(2, 6)}`;
    const { error } = await supabase.from("products").insert({ ...fields, slug });
    if (error) throw new Error(error.message);
  }

  revalidatePath("/", "layout");
  redirect("/admin/productos");
}

export async function deleteProduct(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/", "layout");
  redirect("/admin/productos");
}