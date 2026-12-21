import type { CartItem } from "@/types";
import { formatPrice } from "./format";
import { siteConfig } from "@/config/site";

export function buildWhatsAppUrl(
  items: CartItem[],
  total: number,
  customerName?: string
) {
  const lines = items.map(
    (item, index) =>
      `${index + 1}. ${item.name}\n   Talla: ${item.size} | Cant: ${item.quantity} | ${formatPrice(
        item.price * item.quantity
      )}`
  );

  const message = [
    `Hola ${siteConfig.name}, quiero hacer este pedido:`,
    "",
    ...lines,
    "",
    `Total: ${formatPrice(total)}`,
    customerName?.trim() ? `Nombre: ${customerName.trim()}` : "",
  ]
    .filter((line, i, arr) => !(line === "" && arr[i - 1] === ""))
    .join("\n");

  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}