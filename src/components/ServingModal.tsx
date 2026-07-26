import { useEffect, useState } from "react";
import { X, Check } from "lucide-react";
import { toast } from "sonner";
import { useSelection } from "@/lib/selection";
import { SERVING_LABELS, type Serving } from "@/lib/catalog";

export function ServingModal({
  productId,
  productName,
  onClose,
}: {
  productId: string;
  productName: string;
  onClose: () => void;
}) {
  const { getSavedServing, saveServing } = useSelection();
  const [selected, setSelected] = useState<Serving>(
    () => (getSavedServing(productId) as Serving) ?? "5-6",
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

  const handleSave = () => {
    saveServing(productId, selected);
    toast.success(`Serving saved — ${SERVING_LABELS[selected]}`);
    onClose();
  };

  const options: Serving[] = ["5-6", "8-10"];

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center px-4 transition-opacity duration-300 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0"
        style={{ background: "rgba(31,31,31,0.55)", backdropFilter: "blur(6px)" }}
      />
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-md rounded-[22px] p-7 md:p-8 transition-all duration-300 ${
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
            Serving Size
          </p>
          <h3 className="font-serif text-3xl leading-tight">{productName}</h3>
          <p className="text-sm text-[#1F1F1F]/60 mt-2 leading-relaxed">
            Choose how many servings you'd like.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-7">
          {options.map((o) => {
            const on = selected === o;
            return (
              <button
                key={o}
                onClick={() => setSelected(o)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm transition-all duration-200 border"
                style={{
                  background: on ? "#BDBA93" : "transparent",
                  borderColor: on ? "#BDBA93" : "rgba(31,31,31,0.18)",
                  color: "#1F1F1F",
                }}
              >
                <span
                  className="w-4 h-4 rounded-full flex items-center justify-center border transition-all"
                  style={{
                    borderColor: on ? "#1F1F1F" : "rgba(31,31,31,0.35)",
                    background: on ? "#1F1F1F" : "transparent",
                  }}
                >
                  {on && <Check className="w-3 h-3 text-[#F8F8F6]" />}
                </span>
                <span className="tracking-wide">{SERVING_LABELS[o]}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleSave}
          className="w-full py-3.5 rounded-full text-xs tracking-[0.25em] uppercase transition-all hover:scale-[1.01]"
          style={{ background: "#1F1F1F", color: "#F8F8F6" }}
        >
          Save Serving
        </button>
      </div>
    </div>
  );
}
