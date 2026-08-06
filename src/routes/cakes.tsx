import { createFileRoute, Link } from "@tanstack/react-router";
import { Cake, CakeSlice, ArrowLeft, X, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { toast } from "sonner";
import { useSelection, type AddOn } from "@/lib/selection";
import { CAKE_PRODUCTS, type CatalogProduct, getProductPrice, type Serving, SERVING_LABELS } from "@/lib/catalog";

type Product = CatalogProduct;
const PRODUCTS: Product[] = CAKE_PRODUCTS;

function useModalChrome(onClose: () => void) {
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
  return mounted;
}

function AddOnsModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { addItem, getSavedAddOns, saveAddOns, getSavedServing } = useSelection();
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(getSavedAddOns(product.id)),
  );
  const mounted = useModalChrome(onClose);

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const handleApply = () => {
    const chosen = product.addOns.filter((a) => selected.has(a.id));
    saveAddOns(product.id, chosen.map((c) => c.id));
    const servingValue = product.hasServing
      ? (getSavedServing(product.id) as Serving) ?? "5-6"
      : undefined;
    const servingLabel = servingValue ? SERVING_LABELS[servingValue] : undefined;
    const price = getProductPrice(product, servingValue);
    addItem({ id: product.id, name: product.name, price }, chosen, servingLabel);
    toast.success(
      chosen.length
        ? `${product.name} added — ${chosen.map((c) => c.label).join(", ")}`
        : `${product.name} added`,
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
            Customize
          </p>
          <h3 className="font-serif text-3xl leading-tight">{product.name}</h3>
          <p className="text-sm text-[#1F1F1F]/60 mt-2 leading-relaxed">{product.desc}</p>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-7">
          {product.addOns.map((a) => {
            const on = selected.has(a.id);
            return (
              <button
                key={a.id}
                onClick={() => toggle(a.id)}
                className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm transition-all duration-200 border"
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
                <span className="tracking-wide">{a.label}</span>
                {a.price > 0 && (
                  <span className="font-serif text-sm opacity-80">+${a.price.toFixed(2)}</span>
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

function ServingModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const { getSavedServing, saveServing } = useSelection();
  const [selected, setSelected] = useState<Serving>(
    () => (getSavedServing(product.id) as Serving) ?? "5-6",
  );
  const mounted = useModalChrome(onClose);

  const handleSave = () => {
    saveServing(product.id, selected);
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
          <h3 className="font-serif text-3xl leading-tight">{product.name}</h3>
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

function CakesPage() {
  const [addOnsId, setAddOnsId] = useState<string | null>(null);
  const [servingId, setServingId] = useState<string | null>(null);
  const { addItem, getSavedAddOns, getSavedServing, getSavedZoom, saveZoom, getSavedPosition, getSavedRotate } = useSelection();

  const addOnsProduct = PRODUCTS.find((p) => p.id === addOnsId) ?? null;
  const servingProduct = PRODUCTS.find((p) => p.id === servingId) ?? null;

  const quickAdd = (p: Product) => {
    const savedIds = getSavedAddOns(p.id);
    const addOns: AddOn[] = p.addOns.filter((a) => savedIds.includes(a.id));
    const servingValue = p.hasServing ? (getSavedServing(p.id) as Serving) ?? "5-6" : undefined;
    const servingLabel = servingValue ? SERVING_LABELS[servingValue] : undefined;
    const price = getProductPrice(p, servingValue);
    addItem({ id: p.id, name: p.name, price }, addOns, servingLabel);
    toast.success(`${p.name} added`);
  };

  return (
    <SiteShell>
      <section className="pt-8 md:pt-10 px-6">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            hash="categories"
            className="inline-flex items-center gap-2 text-sm text-[#1F1F1F] hover:text-[#BDBA93] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="tracking-wide">Back to Categories</span>
          </Link>
        </div>
      </section>

      <section className="pt-6 pb-16 md:pb-20 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-5 mb-4">
              <span
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-soft"
                style={{ background: "#BDBA93" }}
              >
                <Cake className="w-7 h-7 text-[#1F1F1F]" />
              </span>
              <h1 className="font-serif text-5xl md:text-6xl leading-tight text-[#1F1F1F]">
                Cakes
              </h1>
              <span
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-soft"
                style={{ background: "#BDBA93" }}
              >
                <CakeSlice className="w-7 h-7 text-[#1F1F1F]" />
              </span>
            </div>
            <p className="text-muted-foreground text-base leading-relaxed">
              Moist, fluffy layers with the perfect balance of textures.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((p) => {
              const servingValue = p.hasServing
                ? (getSavedServing(p.id) as Serving) ?? "5-6"
                : undefined;
              const displayPrice = getProductPrice(p, servingValue);

              return (
                <div
                  key={p.id}
                  className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="aspect-[4/5] overflow-hidden shimmer-bg relative">
                    {p.image ? (
                                    <img
                          data-product-id={p.id}
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover transition-transform duration-300"
                          style={{
                            transform: `scale(${getSavedZoom(p.id)}) rotate(${getSavedRotate(p.id)}deg)`,
                            objectPosition: `${getSavedPosition(p.id).x}% ${getSavedPosition(p.id).y}%`
                          }}
                        />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="font-serif text-sm tracking-[0.3em] uppercase text-muted-foreground/60">
                          Your Photo
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-baseline justify-between mb-2">
                      <h3 className="font-serif text-2xl">{p.name}</h3>
                      <span className="font-serif text-xl">${displayPrice.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{p.desc}</p>
                    {p.preorder && (
                      <p className="font-serif text-xs uppercase tracking-[0.25em] text-foreground mt-2 mb-5">
                        {p.preorder}
                      </p>
                    )}
                    <div className="flex flex-col gap-2">
                      <div className="flex gap-2 flex-nowrap items-stretch">
                        <button
                          onClick={() => quickAdd(p)}
                          className="flex-[5] min-w-0 h-11 px-3 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-[11px] tracking-[0.18em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:shadow-luxury transition-all hover:scale-[1.02]"
                        >
                          Add to Selection
                        </button>
                        <button
                          onClick={() => setAddOnsId(p.id)}
                          className="flex-[2] min-w-0 h-11 px-3 rounded-full text-[#1F1F1F] text-[10px] tracking-[0.14em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:opacity-90 transition-all"
                          style={{ background: "#BDBA93" }}
                        >
                          Add-ons
                        </button>
                      </div>
                      {p.hasServing && (
                        <button
                          onClick={() => setServingId(p.id)}
                          className="w-full py-3 rounded-full text-[10px] tracking-[0.2em] uppercase transition-all hover:opacity-90 border"
                          style={{
                            background: "transparent",
                            borderColor: "#BDBA93",
                            color: "#1F1F1F",
                          }}
                        >
                          Serving
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {addOnsProduct && (
        <AddOnsModal product={addOnsProduct} onClose={() => setAddOnsId(null)} />
      )}
      {servingProduct && (
        <ServingModal product={servingProduct} onClose={() => setServingId(null)} />
      )}
    </SiteShell>
  );
}

export const Route = createFileRoute("/cakes")({
  head: () => ({
    meta: [
      { title: "Cakes — Maison Variétés" },
      {
        name: "description",
        content: "Moist, fluffy cake layers with the perfect balance of textures.",
      },
    ],
  }),
  component: CakesPage,
});
