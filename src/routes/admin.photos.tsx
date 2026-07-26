import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSelection } from "@/lib/selection";
import {
  COOKIE_PRODUCTS,
  MATCHA_PRODUCTS,
  CAKE_PRODUCTS,
  COFFEE_PRODUCTS,
  BEST_SELLER_IDS,
  SPECIAL_ITEMS,
  type CatalogProduct,
} from "@/lib/catalog";
import { ArrowLeft, Check, RotateCcw, Save, Search, Undo2, Redo2 } from "lucide-react";

type Adj = { zoom: number; x: number; y: number };

const GROUPS: { label: string; items: CatalogProduct[] }[] = [
  { label: "Cookies", items: COOKIE_PRODUCTS },
  { label: "Matcha", items: MATCHA_PRODUCTS },
  { label: "Cakes", items: CAKE_PRODUCTS },
  { label: "Coffee", items: COFFEE_PRODUCTS },
];

const BEST_SELLERS_SET = new Set<string>(BEST_SELLER_IDS);
const SPECIALS_SET = new Set<string>(SPECIAL_ITEMS.map((s) => s.id));

function tagsFor(id: string, groupLabel: string): string[] {
  const tags = [groupLabel];
  if (BEST_SELLERS_SET.has(id)) tags.push("Best Seller");
  if (SPECIALS_SET.has(id)) tags.push("Special");
  if (id === "chocolate-chunks" || id === "iced-strawberry-matcha-latte")
    tags.push("Signature");
  return tags;
}

function AdminPhotos() {
  const {
    getSavedZoom,
    saveZoom,
    getSavedPosition,
    savePosition,
    resetPhotoAdjustments,
  } = useSelection();

  const [query, setQuery] = useState("");
  const [savedFlash, setSavedFlash] = useState(false);

  // Per-product undo/redo history stacks (of Adj snapshots).
  const historyRef = useRef<Record<string, { past: Adj[]; future: Adj[] }>>({});
  const [, forceRender] = useState(0);
  const bump = () => forceRender((n) => n + 1);

  useEffect(() => {
    if (!savedFlash) return;
    const t = setTimeout(() => setSavedFlash(false), 1600);
    return () => clearTimeout(t);
  }, [savedFlash]);

  const getHistory = (id: string) => {
    if (!historyRef.current[id]) historyRef.current[id] = { past: [], future: [] };
    return historyRef.current[id];
  };

  const pushHistory = (id: string, prev: Adj) => {
    const h = getHistory(id);
    h.past.push(prev);
    if (h.past.length > 50) h.past.shift();
    h.future = [];
    bump();
  };

  const applyAdj = (id: string, next: Adj) => {
    saveZoom(id, next.zoom);
    savePosition(id, { x: next.x, y: next.y });
  };

  const undo = (id: string) => {
    const h = getHistory(id);
    if (!h.past.length) return;
    const current: Adj = {
      zoom: getSavedZoom(id),
      x: getSavedPosition(id).x,
      y: getSavedPosition(id).y,
    };
    const prev = h.past.pop()!;
    h.future.push(current);
    applyAdj(id, prev);
    bump();
  };

  const redo = (id: string) => {
    const h = getHistory(id);
    if (!h.future.length) return;
    const current: Adj = {
      zoom: getSavedZoom(id),
      x: getSavedPosition(id).x,
      y: getSavedPosition(id).y,
    };
    const next = h.future.pop()!;
    h.past.push(current);
    applyAdj(id, next);
    bump();
  };

  const handleSave = () => setSavedFlash(true);

  const q = query.trim().toLowerCase();
  const filteredGroups = useMemo(() => {
    if (!q) return GROUPS;
    return GROUPS.map((g) => ({
      ...g,
      items: g.items.filter((p) => {
        const hay = [p.name, p.id, ...tagsFor(p.id, g.label)].join(" ").toLowerCase();
        return hay.includes(q);
      }),
    })).filter((g) => g.items.length);
  }, [q]);

  return (
    <main className="min-h-screen bg-[#F8F8F6] text-[#1F1F1F] px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="sticky top-0 z-20 -mx-6 px-6 py-3 mb-6 bg-[#F8F8F6]/95 backdrop-blur border-b border-[#BDBA93]/40 flex items-center justify-between gap-4 flex-wrap">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm hover:text-[#BDBA93] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="tracking-wide">Back to Site</span>
          </Link>
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#1F1F1F]/50" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products…"
              className="w-full rounded-full bg-white border border-[#BDBA93]/50 pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-[#1F1F1F]/50"
            />
          </div>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-full bg-[#1F1F1F] text-white px-5 py-2 text-sm tracking-wide hover:bg-[#1F1F1F]/90 transition-colors"
          >
            {savedFlash ? (
              <>
                <Check className="w-4 h-4" /> Saved
              </>
            ) : (
              <>
                <Save className="w-4 h-4" /> Save
              </>
            )}
          </button>
        </div>

        <div className="flex items-center justify-end mb-6">
          <span className="text-xs uppercase tracking-[0.25em] text-[#1F1F1F]/60">
            Admin · Hidden · Live-Synced
          </span>
        </div>

        <header className="mb-10">
          <h1 className="font-serif text-4xl md:text-5xl mb-3">Photo Editor</h1>
          <p className="text-sm text-[#1F1F1F]/70 max-w-2xl leading-relaxed">
            Drag any image to reposition it inside its real product frame, then
            fine-tune with the zoom slider. Changes save automatically to the
            cloud and apply everywhere the product appears — hero, Signature
            Items, Best Sellers, Specials, and every category page.
          </p>
        </header>

        {filteredGroups.length === 0 && (
          <div className="text-sm text-[#1F1F1F]/60 py-10 text-center">
            No products match “{query}”.
          </div>
        )}

        {filteredGroups.map((g) => (
          <section key={g.label} className="mb-14">
            <h2 className="font-serif text-2xl mb-5 border-b border-[#BDBA93]/40 pb-2">
              {g.label}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {g.items.map((p) => {
                const zoom = getSavedZoom(p.id);
                const pos = getSavedPosition(p.id);
                const h = getHistory(p.id);
                const tags = tagsFor(p.id, g.label);
                return (
                  <div
                    key={p.id}
                    className="rounded-2xl bg-white border border-[#BDBA93]/40 overflow-hidden shadow-sm"
                  >
                    <DragFrame
                      image={p.image}
                      name={p.name}
                      zoom={zoom}
                      pos={pos}
                      onDragStart={() =>
                        pushHistory(p.id, { zoom, x: pos.x, y: pos.y })
                      }
                      onChange={(next) => savePosition(p.id, next)}
                    />
                    <div className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="font-serif text-lg leading-tight truncate">
                            {p.name}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {tags.map((t) => (
                              <span
                                key={t}
                                className="text-[9px] uppercase tracking-[0.18em] bg-[#BDBA93]/25 text-[#1F1F1F]/70 rounded-full px-2 py-0.5"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <IconBtn
                            title="Undo"
                            disabled={!h.past.length}
                            onClick={() => undo(p.id)}
                          >
                            <Undo2 className="w-3.5 h-3.5" />
                          </IconBtn>
                          <IconBtn
                            title="Redo"
                            disabled={!h.future.length}
                            onClick={() => redo(p.id)}
                          >
                            <Redo2 className="w-3.5 h-3.5" />
                          </IconBtn>
                          <IconBtn
                            title="Reset"
                            onClick={() => {
                              pushHistory(p.id, { zoom, x: pos.x, y: pos.y });
                              resetPhotoAdjustments(p.id);
                            }}
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </IconBtn>
                        </div>
                      </div>

                      <ZoomSlider
                        value={zoom}
                        onStart={() =>
                          pushHistory(p.id, { zoom, x: pos.x, y: pos.y })
                        }
                        onChange={(v) => saveZoom(p.id, v)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}

function IconBtn({
  children,
  onClick,
  title,
  disabled,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={title}
      className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#BDBA93]/25 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}

function ZoomSlider({
  value,
  onChange,
  onStart,
}: {
  value: number;
  onChange: (v: number) => void;
  onStart: () => void;
}) {
  return (
    <label className="block">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#1F1F1F]/70 mb-1">
        <span>Zoom</span>
        <span className="font-serif text-[13px] text-[#1F1F1F] normal-case tracking-normal">
          {value.toFixed(2)}×
        </span>
      </div>
      <input
        type="range"
        min={1}
        max={2}
        step={0.01}
        value={value}
        onPointerDown={onStart}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full accent-[#1F1F1F]"
      />
    </label>
  );
}

export const Route = createFileRoute("/admin/photos")({
  head: () => ({
    meta: [
      { title: "Photo Editor — Admin" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPhotos,
});

function DragFrame({
  image,
  name,
  zoom,
  pos,
  onChange,
  onDragStart,
}: {
  image?: string;
  name: string;
  zoom: number;
  pos: { x: number; y: number };
  onChange: (next: { x: number; y: number }) => void;
  onDragStart?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef<{
    mx: number;
    my: number;
    px: number;
    py: number;
    rect: DOMRect;
  } | null>(null);

  return (
    <div
      ref={ref}
      className={`aspect-[4/5] overflow-hidden bg-[#EFEDE4] relative select-none ${
        image ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""
      }`}
      onPointerDown={(e) => {
        if (!image) return;
        const el = ref.current;
        if (!el) return;
        (e.target as Element).setPointerCapture?.(e.pointerId);
        onDragStart?.();
        setDragging(true);
        startRef.current = {
          mx: e.clientX,
          my: e.clientY,
          px: pos.x,
          py: pos.y,
          rect: el.getBoundingClientRect(),
        };
      }}
      onPointerMove={(e) => {
        if (!dragging || !startRef.current) return;
        const { mx, my, px, py, rect } = startRef.current;
        // Movement relative to frame size, scaled so a full drag traverses
        // the visible over-scan created by zoom. Feels natural at any zoom.
        const scale = Math.max(1, zoom);
        const dx = ((e.clientX - mx) / rect.width) * 100 / scale;
        const dy = ((e.clientY - my) / rect.height) * 100 / scale;
        // Dragging right should reveal the left edge → decrease x.
        onChange({
          x: Math.max(0, Math.min(100, px - dx)),
          y: Math.max(0, Math.min(100, py - dy)),
        });
      }}
      onPointerUp={() => {
        setDragging(false);
        startRef.current = null;
      }}
      onPointerCancel={() => {
        setDragging(false);
        startRef.current = null;
      }}
    >
      {image ? (
        <>
          <img
            src={image}
            alt={name}
            draggable={false}
            className="w-full h-full object-cover pointer-events-none"
            style={{
              transform: `scale(${zoom})`,
              objectPosition: `${pos.x}% ${pos.y}%`,
            }}
          />
          <div className="absolute top-2 right-2 text-[10px] uppercase tracking-[0.2em] bg-white/80 px-2 py-1 rounded-full text-[#1F1F1F]/70 pointer-events-none">
            Drag to reposition
          </div>
        </>
      ) : (
        <div className="w-full h-full flex items-center justify-center text-xs uppercase tracking-[0.3em] text-[#1F1F1F]/40">
          No Image
        </div>
      )}
    </div>
  );
}
