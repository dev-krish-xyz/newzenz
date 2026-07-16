const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999"
).replace(/\D/g, "");

export function productOrderLink(productName: string): string {
  const msg = encodeURIComponent(`Hi! I'd like to order: ${productName}`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

export function customOrderLink(details: {
  name: string;
  description: string;
  material?: string;
  quantity?: string;
  contact: string;
}): string {
  const lines = [
    "Hi! I'd like a custom 3D print order:",
    `Name: ${details.name}`,
    `Description: ${details.description}`,
    details.material ? `Material: ${details.material}` : null,
    details.quantity ? `Quantity: ${details.quantity}` : null,
    `Contact: ${details.contact}`,
  ]
    .filter(Boolean)
    .join("\n");
  const msg = encodeURIComponent(lines);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}
