export type Option = {
  id: string;
  name: string;
  slug: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  image_url: string | null;
  sizes: string[];
  is_featured: boolean;
  fabrics: { name: string; slug: string };
  garment_types: { name: string; slug: string };
};

export type CartItem = {
  key: string; // productId + talla
  productId: string;
  slug: string;
  name: string;
  price: number;
  image_url: string | null;
  size: string;
  quantity: number;
};