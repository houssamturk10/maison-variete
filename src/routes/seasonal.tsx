import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PenguinIcon } from "@/components/PenguinIcon";
import { Snowfall } from "@/components/Snowfall";

export const Route = createFileRoute("/seasonal")({
  head: () => ({
    meta: [
      { title: "Winter Items — Maison Variétés" },
      { name: "description", content: "Our rotating collection of seasonal specials." },
    ],
  }),
  component: SeasonalPage,
});

function SeasonalPage() {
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
          <div
            className="relative rounded-3xl overflow-hidden shadow-soft px-6 py-14 md:px-12 md:py-20"
            style={{ background: "#D3E2EE", border: "1px solid rgba(74, 52, 40, 0.12)" }}
          >
            <Snowfall />

            <div className="relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="flex items-center justify-center gap-5 mb-4">
                  <span className="w-14 h-14 rounded-full flex items-center justify-center shadow-soft overflow-hidden" style={{ background: "#40312A" }}>
                    <PenguinIcon className="w-full h-full object-contain" />
                  </span>
                  <h1 className="font-serif text-5xl md:text-6xl leading-tight text-[#4A3428]">Winter Items</h1>
                  <span className="w-14 h-14 rounded-full flex items-center justify-center shadow-soft overflow-hidden" style={{ background: "#40312A" }}>
                    <PenguinIcon className="w-full h-full object-contain" />
                  </span>
                </div>
                <p className="text-[#4A3428]/80 text-base leading-relaxed">
                  Catch these limited-time items before the menu changes.
                </p>
              </div>

              <div
                className="max-w-xl mx-auto rounded-[2rem] p-10 text-center shadow-soft"
                style={{ background: "rgba(248, 248, 246, 0.72)", border: "1px solid rgba(74, 52, 40, 0.12)" }}
              >
                <p className="font-serif text-2xl text-[#4A3428] mb-2">New seasonal items are on their way</p>
                <p className="text-sm text-[#4A3428]/80 leading-relaxed">Check back soon for our next limited-time creations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
