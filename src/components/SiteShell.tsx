import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ComponentType, type ReactNode } from "react";
import { Home, Menu, X, Instagram, ArrowLeft } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { SelectionButton } from "@/components/SelectionButton";
import { useSelection } from "@/lib/selection";
import { SOCIAL, isMobileDevice, openSocial } from "@/lib/social";

function TikTok({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
    >
      <path d="M9 0h1.98c.144.715.54 1.617 1.235 2.512C12.895 3.389 13.797 4 15 4v2c-1.753 0-3.07-.814-4-1.829V11a5 5 0 1 1-5-5v2a3 3 0 1 0 3 3V0Z"/>
    </svg>
  );
}

type IconType = ComponentType<{ className?: string }>;

const NAV = [
  { label: "Home", to: "/" as const },
  { label: "Menu", to: "/" as const, hash: "categories" },
  { label: "About", to: "/" as const, hash: "about" },
  { label: "Contact", to: "/" as const, hash: "contact" },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Toaster position="top-center" />

      <header
        className="fixed top-0 left-0 right-0 z-50 border-b border-[#BDBA93]/30 shadow-soft"
        style={{ background: "rgba(189, 186, 147, 0.85)" }}
      >
        <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <Home className="w-5 h-5 text-accent-foreground" />
              <span className="font-serif text-2xl tracking-wide">Maison Variétés</span>
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            {NAV.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                hash={l.hash}
                className="relative text-foreground/70 hover:text-foreground transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <SelectionButton />
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[90] md:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      >
        <div className="absolute inset-0 bg-[#1F1F1F]/20 backdrop-blur-sm" />
        <aside
          onClick={(e) => e.stopPropagation()}
          className={`absolute top-0 left-0 h-full w-[50%] min-w-[260px] max-w-sm bg-[#F8F8F6] text-[#1F1F1F] rounded-r-3xl shadow-2xl flex flex-col transition-transform duration-300 ease-out ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          role="dialog"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-end px-6 pt-6 pb-3">
            <button
              onClick={() => setMobileOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#BDBA93]/20 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <nav className="flex-1 px-6 py-4 flex flex-col">
            {NAV.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                hash={l.hash}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl py-3 border-b border-[#BDBA93]/30 text-[#1F1F1F] hover:text-[#BDBA93] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>

      <main className="pt-20">{children}</main>

      <section id="contact" className="py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-6">
              <Home className="w-5 h-5" />
              <span className="font-serif text-2xl">Maison Variétés</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Handcrafted cookies and slow-poured beverages, made with quiet attention.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={SOCIAL.instagram.web}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (isMobileDevice()) {
                    e.preventDefault();
                    openSocial("instagram");
                  }
                }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL.tiktok.web}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (isMobileDevice()) {
                    e.preventDefault();
                    openSocial("tiktok");
                  }
                }}
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
                aria-label="TikTok"
              >
                <TikTok className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CategoryPage({
  title,
  subtitle,
  count,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
}: {
  title: string;
  subtitle: string;
  count: number;
  leftIcon: IconType;
  rightIcon: IconType;
}) {
  const { addItem } = useSelection();
  const items = Array.from({ length: count }, (_, i) => ({
    id: `${title.toLowerCase()}-${i + 1}`,
    name: `${title.replace(/s$/, "")} № ${i + 1}`,
    desc: "A signature creation, made with quiet attention and the finest ingredients.",
    price: 8 + i,
  }));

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
                <LeftIcon className="w-7 h-7 text-[#1F1F1F]" />
              </span>
              <h1 className="font-serif text-5xl md:text-6xl leading-tight text-[#1F1F1F]">{title}</h1>
              <span
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-soft"
                style={{ background: "#BDBA93" }}
              >
                <RightIcon className="w-7 h-7 text-[#1F1F1F]" />
              </span>
            </div>
            <p className="text-muted-foreground text-base leading-relaxed">{subtitle}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((p) => (
              <div
                key={p.id}
                className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2"
              >
                <div className="aspect-[4/5] overflow-hidden shimmer-bg flex items-center justify-center">
                  <span className="font-serif text-sm tracking-[0.3em] uppercase text-muted-foreground/60">
                    Your Photo
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-serif text-2xl">{p.name}</h3>
                    <span className="font-serif text-xl">${p.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{p.desc}</p>
                  <div className="flex gap-2">
                    <button
                      onClick={() => addItem(p)}
                      className="flex-[7] py-3 rounded-full bg-primary text-primary-foreground text-xs tracking-[0.2em] uppercase hover:shadow-luxury transition-all hover:scale-[1.02]"
                    >
                      Add to Selection
                    </button>
                    <button
                      className="flex-[3] py-3 rounded-full text-[#1F1F1F] text-[10px] tracking-[0.2em] uppercase hover:opacity-90 transition-all"
                      style={{ background: "#BDBA93" }}
                    >
                      Add-ons
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
