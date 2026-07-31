import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";

export type AddOn = { id: string; label: string; price: number };

export type SelectionItem = {
  key: string;
  productId: string;
  name: string;
  price: number;
  qty: number;
  addOns: AddOn[];
  serving?: string;
};

type SelectionContextValue = {
  items: SelectionItem[];
  count: number;
  total: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  addItem: (
    product: { id: string; name: string; price: number },
    addOns?: AddOn[],
    serving?: string,
  ) => void;
  incrementItem: (key: string) => void;
  decrementItem: (key: string) => void;
  removeItem: (key: string) => void;
  clear: () => void;
  getSavedAddOns: (productId: string) => string[];
  saveAddOns: (productId: string, ids: string[]) => void;
  getSavedServing: (productId: string) => string | undefined;
  saveServing: (productId: string, serving: string) => void;
  getSavedZoom: (productId: string) => number;
  saveZoom: (productId: string, level: number) => void;
  getSavedPosition: (productId: string) => { x: number; y: number };
  savePosition: (productId: string, pos: { x: number; y: number }) => void;
  getSavedRotate: (productId: string) => number;
  saveRotate: (productId: string, deg: number) => void;
  resetPhotoAdjustments: (productId: string) => void;
};

const SelectionContext = createContext<SelectionContextValue | null>(null);

const ITEMS_KEY = "mv.selection.items.v1";
const SAVED_KEY = "mv.selection.saved-addons.v1";
const SAVED_SERVING_KEY = "mv.selection.saved-serving.v1";
const SAVED_ZOOM_KEY = "mv.selection.saved-zoom.v1";
const SAVED_POSITION_KEY = "mv.selection.saved-position.v1";
const SAVED_ROTATE_KEY = "mv.selection.saved-rotate.v1";

const makeKey = (productId: string, addOns: AddOn[], serving?: string) =>
  productId +
  "|" +
  addOns
    .map((a) => a.id)
    .slice()
    .sort()
    .join(",") +
  "|" +
  (serving ?? "");

const itemUnit = (i: SelectionItem) =>
  i.price + i.addOns.reduce((s, a) => s + a.price, 0);

export function SelectionProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<SelectionItem[]>([]);
  const [savedAddOns, setSavedAddOns] = useState<Record<string, string[]>>({});
  const [savedServing, setSavedServing] = useState<Record<string, string>>({});
  const [savedZoom, setSavedZoom] = useState<Record<string, number>>({
    'chocolate-chunks': 1.2,
    'cookies-cream': 1.2,
    'vanilla': 1.2,
    'cinnamon': 1.23,
    'peanut-butter': 1.2,
    'iced-vanilla-matcha-latte': 1.29,
    'iced-strawberry-matcha-latte': 1.88,
    'iced-americano': 1.07,
    'iced-latte': 1.13,
    'vanilla-iced-latte': 1.14,
    'iced-spanish-latte': 1.32,
    'cinnamon-roll-latte': 1.61,
    'sig-birthday-cake-cookie': 1.44,
    'sig-rocky-road-cookie': 1.25,
  });
  const [savedPosition, setSavedPosition] = useState<
    Record<string, { x: number; y: number }>
  >({
    'cinnamon-roll-latte': { x: 49.11, y: 63.79 },
    'iced-americano': { x: 65.47, y: 67.27 },
    'iced-latte': { x: 50.74, y: 50.78 },
    'iced-spanish-latte': { x: 42.39, y: 100 },
    'iced-strawberry-matcha-latte': { x: 49.09, y: 75.46 },
    'iced-vanilla-matcha-latte': { x: 46.43, y: 48.31 },
    'sig-birthday-cake-cookie': { x: 51.58, y: 48.99 },
    'vanilla-iced-latte': { x: 51.28, y: 66.60 },
  });

  const [savedRotate, setSavedRotate] = useState<Record<string, number>>({});
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ITEMS_KEY);
      if (raw) setItems(JSON.parse(raw));
      const rawSaved = localStorage.getItem(SAVED_KEY);
      if (rawSaved) setSavedAddOns(JSON.parse(rawSaved));
      const rawServing = localStorage.getItem(SAVED_SERVING_KEY);
      if (rawServing) setSavedServing(JSON.parse(rawServing));
      const rawZoom = localStorage.getItem(SAVED_ZOOM_KEY);
      if (rawZoom) setSavedZoom(JSON.parse(rawZoom));
      const rawPos = localStorage.getItem(SAVED_POSITION_KEY);
      if (rawPos) setSavedPosition(JSON.parse(rawPos));
      const rawRot = localStorage.getItem(SAVED_ROTATE_KEY);
      if (rawRot) setSavedRotate(JSON.parse(rawRot));
    } catch {}
    setHydrated(true);

    // Load global photo adjustments from Lovable Cloud (overrides local defaults)
    (async () => {
      try {
        const { data, error } = await (supabase
          .from("photo_adjustments")
          .select("product_id, zoom, pos_x, pos_y, rotate") as any);
        if (error || !data) return;
        const zoomMap: Record<string, number> = {};
        const posMap: Record<string, { x: number; y: number }> = {};
        const rotMap: Record<string, number> = {};
        for (const row of data as any[]) {
          zoomMap[row.product_id] = Number(row.zoom);
          posMap[row.product_id] = { x: Number(row.pos_x), y: Number(row.pos_y) };
          rotMap[row.product_id] = Number(row.rotate ?? 0);
        }
        setSavedZoom((prev) => ({ ...prev, ...zoomMap }));
        setSavedPosition((prev) => ({ ...prev, ...posMap }));
        setSavedRotate((prev) => ({ ...prev, ...rotMap }));
      } catch {}
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    } catch {}
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_KEY, JSON.stringify(savedAddOns));
    } catch {}
  }, [savedAddOns, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_SERVING_KEY, JSON.stringify(savedServing));
    } catch {}
  }, [savedServing, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_ZOOM_KEY, JSON.stringify(savedZoom));
    } catch {}
  }, [savedZoom, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_POSITION_KEY, JSON.stringify(savedPosition));
    } catch {}
  }, [savedPosition, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(SAVED_ROTATE_KEY, JSON.stringify(savedRotate));
    } catch {}
  }, [savedRotate, hydrated]);

  // Debounced upsert of photo adjustments to Lovable Cloud, per product.
  const upsertTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const pendingUpserts = useRef<
    Record<string, { zoom: number; x: number; y: number; rotate: number }>
  >({});

  const scheduleUpsert = (productId: string) => {
    const t = upsertTimers.current[productId];
    if (t) clearTimeout(t);
    upsertTimers.current[productId] = setTimeout(async () => {
      const payload = pendingUpserts.current[productId];
      if (!payload) return;
      delete pendingUpserts.current[productId];
      try {
        await (supabase
          .from("photo_adjustments")
          .upsert(
            {
              product_id: productId,
              zoom: payload.zoom,
              pos_x: payload.x,
              pos_y: payload.y,
              rotate: payload.rotate,
              updated_at: new Date().toISOString(),
            } as any,
            { onConflict: "product_id" },
          ) as any);
      } catch {}
    }, 400);
  };

  const value = useMemo<SelectionContextValue>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + itemUnit(i) * i.qty, 0);

    const queueUpsert = (
      productId: string,
      zoom: number,
      pos: { x: number; y: number },
      rotate: number,
    ) => {
      pendingUpserts.current[productId] = { zoom, x: pos.x, y: pos.y, rotate };
      scheduleUpsert(productId);
    };

    return {
      items,
      count,
      total,
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((v) => !v),
      addItem: (product, addOns = [], serving) => {
        const key = makeKey(product.id, addOns, serving);
        setItems((prev) => {
          const idx = prev.findIndex((i) => i.key === key);
          if (idx >= 0) {
            const next = prev.slice();
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
            return next;
          }
          return [
            ...prev,
            {
              key,
              productId: product.id,
              name: product.name,
              price: product.price,
              qty: 1,
              addOns,
              serving,
            },
          ];
        });
      },
      incrementItem: (key) =>
        setItems((prev) =>
          prev.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i)),
        ),
      decrementItem: (key) =>
        setItems((prev) =>
          prev
            .map((i) => (i.key === key ? { ...i, qty: i.qty - 1 } : i))
            .filter((i) => i.qty > 0),
        ),
      removeItem: (key) => setItems((prev) => prev.filter((i) => i.key !== key)),
      clear: () => setItems([]),
      getSavedAddOns: (productId) => savedAddOns[productId] ?? [],
      saveAddOns: (productId, ids) =>
        setSavedAddOns((prev) => ({ ...prev, [productId]: ids })),
      getSavedServing: (productId) => savedServing[productId],
      saveServing: (productId, serving) =>
        setSavedServing((prev) => ({ ...prev, [productId]: serving })),
      getSavedZoom: (productId) => savedZoom[productId] ?? 1,
      saveZoom: (productId, level) => {
        const clamped = Math.max(0.5, Math.min(2, level));
        setSavedZoom((prev) => ({ ...prev, [productId]: clamped }));
        const pos = savedPosition[productId] ?? { x: 50, y: 50 };
        const rot = savedRotate[productId] ?? 0;
        queueUpsert(productId, clamped, pos, rot);
      },
      getSavedPosition: (productId) =>
        savedPosition[productId] ?? { x: 50, y: 50 },
      savePosition: (productId, pos) => {
        const clamped = {
          x: Math.max(0, Math.min(100, pos.x)),
          y: Math.max(0, Math.min(100, pos.y)),
        };
        setSavedPosition((prev) => ({ ...prev, [productId]: clamped }));
        const zoom = savedZoom[productId] ?? 1;
        const rot = savedRotate[productId] ?? 0;
        queueUpsert(productId, zoom, clamped, rot);
      },
      getSavedRotate: (productId) => savedRotate[productId] ?? 0,
      saveRotate: (productId, deg) => {
        const clamped = Math.max(-180, Math.min(180, deg));
        setSavedRotate((prev) => ({ ...prev, [productId]: clamped }));
        const zoom = savedZoom[productId] ?? 1;
        const pos = savedPosition[productId] ?? { x: 50, y: 50 };
        queueUpsert(productId, zoom, pos, clamped);
      },
      resetPhotoAdjustments: (productId) => {
        setSavedZoom((prev) => {
          const next = { ...prev };
          delete next[productId];
          return next;
        });
        setSavedPosition((prev) => {
          const next = { ...prev };
          delete next[productId];
          return next;
        });
        setSavedRotate((prev) => {
          const next = { ...prev };
          delete next[productId];
          return next;
        });
        supabase
          .from("photo_adjustments")
          .delete()
          .eq("product_id", productId)
          .then(() => {});
      },
    };
  }, [items, savedAddOns, savedServing, savedZoom, savedPosition, savedRotate, isOpen]);

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelection() {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error("useSelection must be used within SelectionProvider");
  return ctx;
}
