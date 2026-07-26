import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, CupSoda, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { SiteShell } from "@/components/SiteShell";
import { toast } from "sonner";
import { useSelection, type AddOn } from "@/lib/selection";
import { MATCHA_PRODUCTS, type CatalogProduct, getProductPrice, type Serving, SERVING_LABELS } from "@/lib/catalog";
import { AddOnsModal } from "@/components/AddOnsModal";

type Product = CatalogProduct;
const PRODUCTS: Product[] = MATCHA_PRODUCTS;

function MatchaPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = PRODUCTS.find((p) => p.id === openId) ?? null;
  const { addItem, getSavedAddOns, getSavedZoom, saveZoom, getSavedServing, getSavedPosition, getSavedRotate } = useSelection();

  const quickAdd = (p: Product) => {
    const savedIds = getSavedAddOns(p.id);
    const addOns: AddOn[] = p.addOns.filter((a) => savedIds.includes(a.id));
    const serving = p.hasServing ? (getSavedServing(p.id) as Serving) ?? "5-6" : undefined;
    const price = getProductPrice(p, serving);
    const servingLabel = serving ? SERVING_LABELS[serving] : undefined;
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
                <Leaf className="w-7 h-7 text-[#1F1F1F]" />
              </span>
              <h1 className="font-serif text-5xl md:text-6xl leading-tight text-[#1F1F1F]">
                Matcha
              </h1>
              <span
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-soft"
                style={{ background: "#BDBA93" }}
              >
                <CupSoda className="w-7 h-7 text-[#1F1F1F]" />
              </span>
            </div>
            <p className="text-muted-foreground text-base leading-relaxed">
              Rich, creamy, and smooth — paired with your favorite flavors.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((p) => {
              const serving = p.hasServing ? (getSavedServing(p.id) as Serving) ?? "5-6" : undefined;
              const price = getProductPrice(p, serving);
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
                      <span className="font-serif text-xl">${price.toFixed(2)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                      {p.desc}
                    </p>
                    <div className="flex gap-2 flex-nowrap items-stretch">
                      <button
                        onClick={() => quickAdd(p)}
                        className="flex-[5] min-w-0 h-11 px-3 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-[11px] tracking-[0.18em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:shadow-luxury transition-all hover:scale-[1.02]"
                      >
                        Add to Selection
                      </button>
                      <button
                        onClick={() => setOpenId(p.id)}
                        className="flex-[2] min-w-0 h-11 px-3 rounded-full text-[#1F1F1F] text-[10px] tracking-[0.14em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:opacity-90 transition-all"
                        style={{ background: "#BDBA93" }}
                      >
                        Add-ons
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {open && <AddOnsModal product={open} onClose={() => setOpenId(null)} />}
    </SiteShell>
  );
}

export const Route = createFileRoute("/matcha")({
  head: () => ({
    meta: [
      { title: "Matcha — Maison Variétés" },
      {
        name: "description",
        content:
          "Rich, creamy matcha beverages handcrafted at Maison Variétés — vanilla and strawberry matcha lattes.",
      },
    ],
  }),
  component: MatchaPage,
});
