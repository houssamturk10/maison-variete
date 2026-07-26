import type { SelectionItem } from "@/lib/selection";

export const WHATSAPP_NUMBER = "96181402612";

const DIVIDER = "--------------------------------";

export function buildOrderReceipt(
  items: SelectionItem[],
  total: number,
  now: Date = new Date(),
): string {
  const date = now.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const time = now.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });

  const lines: string[] = [
    "🧾 Maison Variété Order",
    "",
    `Date: ${date}`,
    `Time: ${time}`,
    "",
    DIVIDER,
    "",
  ];

  for (const item of items) {
    const unit = item.price + item.addOns.reduce((s, a) => s + a.price, 0);
    lines.push(`• ${item.name} × ${item.qty}`);
    for (const a of item.addOns) {
      lines.push(`  - ${a.label}${a.price > 0 ? ` (+$${a.price.toFixed(2)})` : ""}`);
    }
    if (item.serving) lines.push(`  - Serving: ${item.serving}`);
    lines.push("");
    lines.push(`Price: $${(unit * item.qty).toFixed(2)}`);
    lines.push("");
    lines.push(DIVIDER);
    lines.push("");
  }

  lines.push(`TOTAL: $${total.toFixed(2)}`);
  lines.push("");
  lines.push("Thank you!");

  return lines.join("\n");
}

export function openWhatsAppOrder(message: string) {
  const encoded = encodeURIComponent(message);
  const appUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  const webUrl = `https://web.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encoded}`;
  // wa.me opens the native app when installed and falls back to WhatsApp Web.
  const win = window.open(appUrl, "_blank", "noopener,noreferrer");
  if (!win) window.location.href = webUrl;
}
