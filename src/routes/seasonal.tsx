import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Snowfall } from "@/components/Snowfall";
import { Button } from "@/components/ui/button";
import { SEASONAL_PRODUCTS } from "@/lib/catalog";
import { useSelection } from "@/lib/selection";
import { toast } from "sonner";
import leftIcon from "@/assets/seasonal/winter-left-penguin.jpg.asset.json";
import rightIcon from "@/assets/seasonal/winter-right-penguin.jpg.asset.json";

export const Route = createFileRoute("/seasonal")({
  head: () => ({
    meta: [
      { title: "Winter Items — Maison Variétés" },
      { name: "description", content: "Our rotating collection of seasonal specials." },
      { property: "og:title", content: "Winter Items — Maison Variétés" },
      { property: "og:description", content: "Catch these limited-time items before the menu changes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SeasonalPage,
});

function SeasonalPage() {
  const { addItem } = useSelection();
  return (
    <div className="relative isolate min-h-screen">
      <div aria-hidden className="winter-page-background pointer-events-none fixed inset-0 -z-10 bg-winter-background">
        <Snowfall />
      </div>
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
            <div className="relative py-14 md:py-20 text-winter-foreground">

            <div className="relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="flex items-center justify-center gap-3 md:gap-5 mb-4">
                  <span className="w-14 h-14 shrink-0 flex items-center justify-center">
                    <img src={leftIcon.url} alt="Penguin enjoying a cookie" className="w-full h-full object-contain" />
                  </span>
                  <h1 className="min-w-0 font-serif text-5xl md:text-6xl leading-tight">Winter Items</h1>
                  <span className="w-14 h-14 shrink-0 flex items-center justify-center">
                    <img src={rightIcon.url} alt="Penguin holding a Variétés drink" className="w-full h-full object-contain" />
                  </span>
                </div>
                <p className="text-winter-foreground/80 text-base leading-relaxed">
                  Catch these limited-time items before the menu changes.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {SEASONAL_PRODUCTS.map((product) => (
                  <article key={product.id} className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 text-foreground">
                    <div aria-hidden className="aspect-[4/5] overflow-hidden shimmer-bg" />
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-3 mb-5">
                        <h2 className="font-serif text-2xl">{product.name}</h2>
                        <span className="shrink-0 font-serif text-xl">${product.price.toFixed(2)}</span>
                      </div>
                      <Button className="w-full h-11 rounded-full text-xs uppercase hover:shadow-luxury transition-all hover:scale-[1.02]" onClick={() => {
                        addItem(product, []);
                        toast.success(`${product.name} added`);
                      }}>
                        Add to Selection
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
    </div>
  );
}
