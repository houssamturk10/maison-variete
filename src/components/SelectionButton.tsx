import { ShoppingBag, X, Plus, Minus, Trash2 } from "lucide-react";
import { useSelection } from "@/lib/selection";
import { buildOrderReceipt, openWhatsAppOrder } from "@/lib/whatsapp";
import { useEffect } from "react";

export function SelectionButton() {
  const { count, open } = useSelection();
  return (
    <button
      onClick={open}
      className="relative flex items-center gap-2 px-4 py-2 rounded-full glass hover:shadow-glow transition-all"
      aria-label="Open selection"
    >
      <ShoppingBag className="w-4 h-4" />
      <span className="text-sm hidden sm:inline">Selection</span>
      {count > 0 && (
        <span
          className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full text-xs flex items-center justify-center"
          style={{ background: "#1F1F1F", color: "#F8F8F6" }}
        >
          {count}
        </span>
      )}
    </button>
  );
}

export function SelectionDrawer() {
  const {
    items,
    total,
    count,
    isOpen,
    close,
    incrementItem,
    decrementItem,
    removeItem,
    clear,
  } = useSelection();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const placeOrder = () => {
    if (items.length === 0) return;
    openWhatsAppOrder(buildOrderReceipt(items, total));
    // Cart is intentionally preserved until the customer clears it.
  };

  if (!isOpen) return null;


  return (
    <div className="fixed inset-0 z-[110] flex" onClick={close}>
      <div
        className="absolute inset-0"
        style={{ background: "rgba(31,31,31,0.45)", backdropFilter: "blur(6px)" }}
      />
      <aside
        onClick={(e) => e.stopPropagation()}
        className="relative ml-auto w-full max-w-md h-full flex flex-col animate-fade-up"
        style={{ background: "#F8F8F6", color: "#1F1F1F" }}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#BDBA93]/30">
          <h3 className="font-serif text-2xl">Your Selection</h3>
          <button
            onClick={close}
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#BDBA93]/25 transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {count === 0 ? (
            <div className="text-center py-20 text-[#1F1F1F]/60">
              <ShoppingBag className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p>Your selection is empty.</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((i) => {
                const addOnTotal = i.addOns.reduce((s, a) => s + a.price, 0);
                const unit = i.price + addOnTotal;
                return (
                  <li
                    key={i.key}
                    className="rounded-2xl p-4 border border-[#BDBA93]/40"
                    style={{ background: "#FFFFFF" }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="font-serif text-lg leading-tight">
                          {i.name}
                        </div>
                        <div className="text-xs text-[#1F1F1F]/60 mt-0.5">
                          ${i.price.toFixed(2)} base
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(i.key)}
                        aria-label="Remove"
                        className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#BDBA93]/25 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {(i.addOns.length > 0 || i.serving) && (
                      <ul className="mt-3 space-y-1">
                        {i.serving && (
                          <li className="flex items-center justify-between text-xs text-[#1F1F1F]/75">
                            <span className="tracking-wide">Serving: {i.serving}</span>
                          </li>
                        )}
                        {i.addOns.map((a) => (
                          <li
                            key={a.id}
                            className="flex items-center justify-between text-xs text-[#1F1F1F]/75"
                          >
                            <span className="tracking-wide">+ {a.label}</span>
                            {a.price > 0 && (
                              <span className="font-serif">
                                +${a.price.toFixed(2)}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decrementItem(i.key)}
                          className="w-7 h-7 rounded-full border border-[#BDBA93]/60 flex items-center justify-center hover:bg-[#BDBA93]/20 transition-colors"
                          aria-label="Decrease"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm w-6 text-center">{i.qty}</span>
                        <button
                          onClick={() => incrementItem(i.key)}
                          className="w-7 h-7 rounded-full border border-[#BDBA93]/60 flex items-center justify-center hover:bg-[#BDBA93]/20 transition-colors"
                          aria-label="Increase"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="font-serif text-base">
                        ${(unit * i.qty).toFixed(2)}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {count > 0 && (
          <div className="px-6 py-5 border-t border-[#BDBA93]/30">
            <div className="flex justify-between items-baseline mb-4">
              <span className="text-sm text-[#1F1F1F]/70 tracking-[0.2em] uppercase">
                Total
              </span>
              <span className="font-serif text-2xl">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={placeOrder}
              className="w-full h-12 rounded-full text-xs tracking-[0.25em] uppercase transition-all hover:scale-[1.01]"
              style={{ background: "#1F1F1F", color: "#F8F8F6" }}
            >
              Place Order
            </button>
            <button
              onClick={clear}
              className="w-full mt-3 text-xs tracking-[0.2em] uppercase text-[#1F1F1F]/60 hover:text-[#1F1F1F] transition-colors"
            >
              Clear Selection
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
