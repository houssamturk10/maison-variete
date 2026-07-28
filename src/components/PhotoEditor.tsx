import { useEffect, useState, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useSelection } from "@/lib/selection";
import { Pencil, Check, X as XIcon, RotateCcw } from "lucide-react";

type Anchor = {
  id: string;
  rect: DOMRect;
  radius: string;
  imgSrc: string | null;
};

const EDIT_MODE_KEY = "mv.photo-editor.enabled.v1";
/** Edit mode toggled via a floating button (persisted in localStorage) or ?edit=1. */
function useEditMode(): [boolean, (v: boolean) => void] {
  const [on, setOn] = useState(false);
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("edit") === "1") {
        setOn(true);
        localStorage.setItem(EDIT_MODE_KEY, "1");
        return;
      }
      setOn(localStorage.getItem(EDIT_MODE_KEY) === "1");
    } catch {}
  }, []);
  const set = (v: boolean) => {
    setOn(v);
    try {
      localStorage.setItem(EDIT_MODE_KEY, v ? "1" : "0");
    } catch {}
  };
  return [on, set];
}

function useAnchors(): Anchor[] {
  const [anchors, setAnchors] = useState<Anchor[]>([]);

  const recompute = useCallback(() => {
    const nodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-product-id]"),
    );
    const next: Anchor[] = nodes.map((n) => {
      const img = n.tagName === "IMG" ? (n as HTMLImageElement) : n.querySelector("img");
      // The frame is the nearest rounded ancestor of the img.
      const frame =
        n.tagName === "IMG"
          ? (n.parentElement as HTMLElement) ?? n
          : n;
      const rect = frame.getBoundingClientRect();
      const radius = getComputedStyle(frame).borderRadius || "0px";
      return {
        id: n.getAttribute("data-product-id")!,
        rect,
        radius,
        imgSrc: img?.getAttribute("src") ?? null,
      };
    });
    setAnchors(next);
  }, []);

  useEffect(() => {
    recompute();
    const ro = new ResizeObserver(recompute);
    document.querySelectorAll("[data-product-id]").forEach((n) => {
      ro.observe(n);
      const frame = n.tagName === "IMG" ? n.parentElement : n;
      if (frame) ro.observe(frame);
    });
    const mo = new MutationObserver(recompute);
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", recompute, true);
    window.addEventListener("resize", recompute);
    const t = setInterval(recompute, 500);
    return () => {
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", recompute, true);
      window.removeEventListener("resize", recompute);
      clearInterval(t);
    };
  }, [recompute]);

  return anchors;
}

function InlineEditor({
  anchor,
  onClose,
}: {
  anchor: Anchor;
  onClose: () => void;
}) {
  const {
    getSavedZoom,
    getSavedPosition,
    saveZoom,
    savePosition,
    resetPhotoAdjustments,
  } = useSelection();

  const [zoom, setZoom] = useState(() => getSavedZoom(anchor.id));
  const [pos, setPos] = useState(() => getSavedPosition(anchor.id));

  const dragging = useRef(false);
  const start = useRef({ x: 0, y: 0, posX: 50, posY: 50 });
  const frameRef = useRef<HTMLDivElement>(null);

  // Hide the underlying page image while editing so our overlay is the only visible copy.
  useEffect(() => {
    const el = document.querySelector<HTMLImageElement>(
      `img[data-product-id="${CSS.escape(anchor.id)}"]`,
    );
    if (!el) return;
    const prev = el.style.visibility;
    el.style.visibility = "hidden";
    return () => {
      el.style.visibility = prev;
    };
  }, [anchor.id]);

  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY, posX: pos.x, posY: pos.y };
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const dx = ((e.clientX - start.current.x) / rect.width) * 100;
    const dy = ((e.clientY - start.current.y) / rect.height) * 100;
    setPos({
      x: Math.max(0, Math.min(100, start.current.posX - dx)),
      y: Math.max(0, Math.min(100, start.current.posY - dy)),
    });
  };
  const onUp = () => {
    dragging.current = false;
  };
  const onWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => Math.max(0.5, Math.min(2, z - e.deltaY * 0.001)));
  };

  const handleSave = () => {
    saveZoom(anchor.id, zoom);
    savePosition(anchor.id, pos);
    onClose();
  };
  const handleReset = () => {
    resetPhotoAdjustments(anchor.id);
    setZoom(1);
    setPos({ x: 50, y: 50 });
  };

  const { rect, radius, imgSrc } = anchor;

  return createPortal(
    <>
      {/* Dim the rest of the page */}
      <div
        onClick={onClose}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9997 }}
      />
      {/* Editable image sitting exactly over the original frame */}
      <div
        ref={frameRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onWheel={onWheel}
        style={{
          position: "fixed",
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
          borderRadius: radius,
          overflow: "hidden",
          zIndex: 9998,
          cursor: dragging.current ? "grabbing" : "grab",
          touchAction: "none",
          userSelect: "none",
          boxShadow: "0 0 0 2px rgba(255,255,255,0.9), 0 20px 60px rgba(0,0,0,0.4)",
          background: "#f3f3f3",
        }}
      >
        {imgSrc && (
          <img
            src={imgSrc}
            alt=""
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: `${pos.x}% ${pos.y}%`,
              transform: `scale(${zoom})`,
              pointerEvents: "none",
              display: "block",
            }}
          />
        )}
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 8,
            right: 8,
            fontSize: 10,
            color: "white",
            background: "rgba(0,0,0,0.55)",
            padding: "4px 8px",
            borderRadius: 6,
            pointerEvents: "none",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Drag to reposition · scroll to zoom
        </div>
      </div>
      {/* Controls below the frame */}
      <div
        style={{
          position: "fixed",
          top: Math.min(rect.bottom + 10, window.innerHeight - 120),
          left: Math.max(8, Math.min(rect.left, window.innerWidth - Math.min(rect.width, 360) - 8)),
          width: Math.min(Math.max(rect.width, 280), 360),
          zIndex: 9999,
          background: "white",
          borderRadius: 16,
          padding: 12,
          boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "#666", minWidth: 40 }}>
            Zoom
          </span>
          <input
            type="range"
            min={0.5}
            max={2}
            step={0.01}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: "#000" }}
          />
          <span style={{ fontSize: 11, fontFamily: "monospace", minWidth: 42, textAlign: "right" }}>
            {Math.round(zoom * 100)}%
          </span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            onClick={handleReset}
            title="Reset"
            style={{
              width: 40,
              height: 38,
              borderRadius: 999,
              border: "1px solid #ddd",
              background: "white",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
            }}
          >
            <RotateCcw style={{ width: 14, height: 14 }} />
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              height: 38,
              borderRadius: 999,
              border: "1px solid #ddd",
              background: "white",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <XIcon style={{ width: 14, height: 14 }} />
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 2,
              height: 38,
              borderRadius: 999,
              border: "none",
              background: "#1F1F1F",
              color: "white",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <Check style={{ width: 14, height: 14 }} />
            Save
          </button>
        </div>
      </div>
    </>,
    document.body,
  );
}

function EditIconButton({
  anchor,
  onOpen,
}: {
  anchor: Anchor;
  onOpen: (id: string) => void;
}) {
  const { rect } = anchor;
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onOpen(anchor.id);
      }}
      title="Edit image"
      aria-label="Edit image"
      style={{
        position: "fixed",
        top: rect.top + 8,
        left: rect.left + 8,
        width: 32,
        height: 32,
        borderRadius: 999,
        background: "rgba(0,0,0,0.7)",
        color: "white",
        border: "none",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9996,
        cursor: "pointer",
        backdropFilter: "blur(4px)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      <Pencil style={{ width: 14, height: 14 }} />
    </button>
  );
}

/** Product ids that always show a pencil button, even when global edit mode is off. */
const ALWAYS_ON_IDS = new Set<string>([
  "sig-birthday-cake-cookie",
  "sig-rocky-road-cookie",
  "gallery-1",
  "gallery-2",
  "gallery-3",
  "gallery-4",
]);

export function PhotoEditor() {
  const [editMode, setEditMode] = useEditMode();
  const anchors = useAnchors();
  const [openId, setOpenId] = useState<string | null>(null);

  const openAnchor = openId ? anchors.find((a) => a.id === openId) : null;
  const count = anchors.filter((a) => a.imgSrc).length;

  const visibleAnchors = anchors.filter(
    (a) => a.imgSrc && (editMode || ALWAYS_ON_IDS.has(a.id)),
  );

  return (
    <>
      {/* Always-visible toggle button so you can enable editing anywhere */}
      {!openId && (
        <button
          onClick={() => setEditMode(!editMode)}
          style={{
            position: "fixed",
            top: 12,
            right: 12,
            zIndex: 9995,
            background: editMode ? "#1F1F1F" : "rgba(31,31,31,0.75)",
            color: "white",
            padding: "8px 14px",
            borderRadius: 999,
            fontSize: 11,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            border: "none",
            cursor: "pointer",
          }}
          title="Toggle photo edit mode"
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              background: editMode ? "#4ade80" : "#888",
              boxShadow: editMode ? "0 0 0 4px rgba(74,222,128,0.25)" : "none",
            }}
          />
          {editMode ? (
            <>Photo edit ON · {count} images</>
          ) : (
            <>Enable photo edit</>
          )}
          <Pencil style={{ width: 12, height: 12 }} />
        </button>
      )}
      {!openId &&
        visibleAnchors.map((a) => (
          <EditIconButton key={a.id} anchor={a} onOpen={setOpenId} />
        ))}
      {openAnchor && (
        <InlineEditor anchor={openAnchor} onClose={() => setOpenId(null)} />
      )}
    </>
  );
}

