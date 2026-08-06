import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { toast } from "sonner";
import { useSelection, type AddOn } from "@/lib/selection";
import { getProductPrice, type CatalogProduct, type Serving, SERVING_LABELS } from "@/lib/catalog";

export function AddOnsModal({
  product,
  onClose,
}: {
  product: CatalogProduct;
  onClose: () => void;
}) {
  const { addItem, getSavedAddOns, saveAddOns, getSavedServing } = useSelection();
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(getSavedAddOns(product.id)),
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setMounted(true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(t);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handleApply = () => {
    const chosen = product.addOns.filter((a) => selected.has(a.id));
    saveAddOns(product.id, chosen.map((c) => c.id));
    const serving = product.hasServing
      ? (getSavedServing(product.id) as Serving) ?? "5-6"
      : undefined;
    const price = getProductPrice(product, serving);
    const servingLabel = serving ? SERVING_LABELS[serving] : undefined;
    addItem(
      { id: product.id, name: product.name, price },
      chosen,
      servingLabel,
    );
    toast.success(
      chosen.length
        ? `${product.name} added — ${chosen.map((c) => c.label).join(", ")}`
        : `${product.name} added`,
      { duration: 1500 },
    );
    onClose();
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-opacity duration-300 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} add-ons`}
    >
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(31,31,31,0.55)",
          backdropFilter: "blur(6px)",
        }}
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-md rounded-[22px] p-4 md:p-8 transition-all duration-300 ${
          mounted ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        style={{
          background: "#F8F8F6",
          color: "#1F1F1F",
          boxShadow: "0 30px 80px -20px rgba(31,31,31,0.35)",
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#BDBA93]/25 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-6 pr-8">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#1F1F1F]/50 mb-2">
            Customize
          </p>
          <h3 className="font-serif text-3xl leading-tight">{product.name}</h3>
          <p className="text-sm text-[#1F1F1F]/60 mt-2 leading-relaxed">
            {product.desc}
          </p>
          {product.preorder && (
            <p className="font-serif text-[10px] uppercase tracking-[0.25em] text-[#1F1F1F] mt-2">
              {product.preorder}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2 mb-7">
          {product.addOns.map((a: AddOn) => {
            const on = selected.has(a.id);
            return (
              <button
                key={a.id}
                onClick={() => toggle(a.id)}
                className="group inline-flex items-center gap-2 px-3 py-2.5 rounded-full text-sm transition-all duration-200 border"
                style={{
                  background: on ? "#BDBA93" : "transparent",
                  borderColor: on ? "#BDBA93" : "rgba(31,31,31,0.18)",
                  color: "#1F1F1F",
                }}
              >
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center border transition-all shrink-0"
                  style={{
                    borderColor: on ? "#1F1F1F" : "rgba(31,31,31,0.35)",
                    background: on ? "#1F1F1F" : "transparent",
                  }}
                >
                  {on && <Check className="w-2.5 h-2.5 text-[#F8F8F6]" />}
                </span>
                <span className="text-left text-xs whitespace-nowrap">{a.label}</span>
                {a.price > 0 && (
                  <span className="font-serif text-sm opacity-80 shrink-0">
                    +${a.price.toFixed(2)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          onClick={handleApply}
          className="w-full py-3.5 rounded-full text-xs tracking-[0.25em] uppercase transition-all hover:scale-[1.01]"
          style={{ background: "#1F1F1F", color: "#F8F8F6" }}
        >
          Add to Selection
        </button>
      </div>
    </div>
  );
}
