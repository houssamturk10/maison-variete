import { Snowfall } from "@/components/Snowfall";
import { PenguinIcon } from "@/components/PenguinIcon";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SOCIAL } from "@/lib/social";
import {
  ShoppingBag,
  Heart,
  Star,
  MapPin,
  Clock,
  Instagram,
  Plus,
  Minus,
  X,
  Home,
  ArrowRight,
  Mail,
  Menu,
  Cookie,
  Coffee,
  
  Cake,
  Leaf,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { useSelection, type AddOn } from "@/lib/selection";
import { SelectionButton } from "@/components/SelectionButton";
import { AddOnsModal } from "@/components/AddOnsModal";
import { ServingModal } from "@/components/ServingModal";
import {
  BEST_SELLER_IDS,
  SPECIAL_ITEMS,
  SERVING_LABELS,
  findCatalogProduct,
  getProductPrice,
  type CatalogProduct,
  type Serving,
} from "@/lib/catalog";

import heroCookies from "@/assets/hero-cookies.jpg";
const heroDrink = { url: "/assets/hero-drinks-cafe.jpg" };
import aboutImg from "@/assets/about.jpg";
const gallery1 = { url: "/assets/gallery-1.jpg" };
const gallery2New = { url: "/assets/gallery-2-new.png" };
const gallery3 = { url: "/assets/gallery-3.jpg" };
const gallery4 = { url: "/assets/gallery-4.jpg" };

function smoothScrollTo(id: string, offset = 80, duration = 1000) {
  const el = document.getElementById(id);
  if (!el) return;
  const startY = window.scrollY;
  const targetY = el.getBoundingClientRect().top + startY - offset;
  const distance = targetY - startY;
  const startTime = performance.now();
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const elapsed = Math.min(1, (now - startTime) / duration);
    window.scrollTo(0, startY + distance * ease(elapsed));
    if (elapsed < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Varietes — Specialty cookies, cakes, and beverages" },
      {
        name: "description",
        content:
          "Maison Varietes is a luxury artisan house of gourmet cookies and specialty beverages, crafted with care for the discerning palate.",
      },
      { property: "og:title", content: "Maison Varietes — Specialty cookies, cakes, and beverages" },
      { property: "og:description", content: "Maison Varietes is a luxury artisan house of gourmet cookies and specialty beverages, crafted with care for the discerning palate." },
    ],
  }),
  component: Index,
});

type Product = {
  id: string;
  name: string;
  desc: string;
  price: number;
  img: string;
  category: "cookie" | "drink";
};

const cookies: Product[] = [
  { id: "c1", name: "Matcha Pearl", desc: "Stone-ground ceremonial matcha, white chocolate veil.", price: 8, img: "", category: "cookie" },
  { id: "c2", name: "Champagne Caramel", desc: "Salted caramel, 24k edible gold leaf.", price: 12, img: "", category: "cookie" },
  { id: "c3", name: "Noir Hazelnut", desc: "Single-origin cocoa, Piedmont hazelnut praline.", price: 10, img: "", category: "cookie" },
];

const drinks: Product[] = [
  { id: "d1", name: "Silver Cappuccino", desc: "Triple-ristretto, micro-foamed silver milk.", price: 7, img: "", category: "drink" },
  { id: "d2", name: "Platinum Shake", desc: "Madagascar vanilla, edible gold dust.", price: 11, img: "", category: "drink" },
  { id: "d3", name: "Pearl Matcha", desc: "Iced ceremonial matcha, oat cream, fresh mint.", price: 9, img: "", category: "drink" },
];

const bestSellers: CatalogProduct[] = BEST_SELLER_IDS
  .map((id) => findCatalogProduct(id))
  .filter((p): p is CatalogProduct => Boolean(p));

const specials: CatalogProduct[] = SPECIAL_ITEMS
  .map(({ id, desc, preorder }) => {
    const p = findCatalogProduct(id);
    if (!p) return undefined;
    // Override triple-chocolate for specials
    if (id === "triple-chocolate") {
      return { 
        ...p, 
        name: "Triple Chocolate cake", 
        price: 10, 
        desc, 
        ...(preorder ? { preorder } : {}),
        image: "/assets/special-1.png",
        hasServing: false,
        addOns: [
          { id: "birthday-sprinkles", label: "birthday sprinkles", price: 0.25 }
        ]
      };
    }
    return { ...p, desc, ...(preorder ? { preorder } : {}) };
  })
  .filter((p): p is CatalogProduct => Boolean(p));

const signatures: CatalogProduct[] = [
  {
    id: "sig-birthday-cake-cookie",
    name: "Birthday Cake Cookie",
    desc: "A soft, chewy cookie filled with white chocolate chunks and festive birthday sprinkles.",
    price: 3.5,
    addOns: [
      { id: "extra-sprinkles", label: "Extra Sprinkles", price: 0.5 },
      { id: "extra-white-choc", label: "Extra White Chocolate Chunks", price: 0.5 },
    ],
    image: "/assets/sig-birthday-cake-cookie.png",
  },
  {
    id: "sig-rocky-road-cookie",
    name: "Rocky Road Cookie",
    desc: "A soft, chewy cookie packed with rich chocolate chunks, jelly bears, marshmallows, and crunchy salted pretzels for the ultimate sweet-and-salty bite.",
    price: 4.0,
    addOns: [{ id: "sea-salt", label: "Sea Salt", price: 0 }],
    image: "/assets/sig-2.jpg",
  },
  {
    id: "sig-honeycomb-chamomile-cake",
    name: "Honeycomb Chamomile Cake",
    desc: "Almond sponge infused with chamomile, layered with honey white chocolate whipped ganache, and finished with crushed honeycomb.",
    preorder: "Preorder 2 days before",
    price: 22, // Default (5-6)
    prices: {
      "5-6": 22,
      "8-10": 32
    },
    hasServing: true,
    addOns: [
      { id: "extra-white-choc-ganache", label: "Extra White Chocolate Ganache", price: 3 },
    ],
    image: "/assets/sig-3.jpg",
  },
];

const galleryImages = [
  { id: "gallery-1", src: gallery1.url, h: "row-span-2" },
  { id: "gallery-2", src: gallery2New.url, h: "" },
  { id: "gallery-3", src: gallery3.url, h: "row-span-2" },
  { id: "gallery-4", src: gallery4.url, h: "" },
];

const testimonials = [
  { name: "Isabelle Laurent", role: "Pastry Critic, Paris", text: "Maison Varietes has redefined what a cookie can be. Each bite is a sonnet in butter and silver." },
  { name: "James Whitford", role: "Sommelier, London", text: "Their beverages pair with the cookies the way a great Burgundy pairs with truffle. Quietly transcendent." },
  { name: "Aiko Tanaka", role: "Hotelier, Kyoto", text: "We've replaced our afternoon tea entirely. The guests notice. The reviews followed." },
];

function Index() {
  const selection = useSelection();
  const [favs, setFavs] = useState<Set<string>>(new Set());
  const [scrollY, setScrollY] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openBestSellerId, setOpenBestSellerId] = useState<string | null>(null);
  const openBestSeller = bestSellers.find((p) => p.id === openBestSellerId) ?? null;
  const [openSpecialAddOnsId, setOpenSpecialAddOnsId] = useState<string | null>(null);
  const openSpecialAddOns = specials.find((p) => p.id === openSpecialAddOnsId) ?? null;
  const [openSpecialServingId, setOpenSpecialServingId] = useState<string | null>(null);
  const openSpecialServing = specials.find((p) => p.id === openSpecialServingId) ?? null;
  const [openSignatureAddOnsId, setOpenSignatureAddOnsId] = useState<string | null>(null);
  const openSignatureAddOns = signatures.find((p) => p.id === openSignatureAddOnsId) ?? null;
  const [openSignatureServingId, setOpenSignatureServingId] = useState<string | null>(null);
  const openSignatureServing = signatures.find((p) => p.id === openSignatureServingId) ?? null;
  const lastScrollRef = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      if (y < 80) {
        setHeaderVisible(true);
      } else if (y > lastScrollRef.current + 4) {
        setHeaderVisible(false);
      } else if (y < lastScrollRef.current - 4) {
        setHeaderVisible(true);
      }
      lastScrollRef.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);


  const addToCart = (p: Product) => {
    selection.addItem({ id: p.id, name: p.name, price: p.price });
    toast.success("Added to your selection");
  };
  const quickAddCatalog = (p: CatalogProduct) => {
    const savedIds = selection.getSavedAddOns(p.id);
    const addOns: AddOn[] = p.addOns.filter((a) => savedIds.includes(a.id));
    const serving = p.hasServing
      ? (selection.getSavedServing(p.id) as Serving) ?? "5-6"
      : undefined;
    const price = getProductPrice(p, serving);
    const servingLabel = serving ? SERVING_LABELS[serving] : undefined;
    selection.addItem({ id: p.id, name: p.name, price }, addOns, servingLabel);
    toast.success(`${p.name} added`);
  };
  const toggleFav = (id: string) =>
    setFavs((f) => {
      const n = new Set(f);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Toaster position="top-center" />

      {/* NAV */}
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
            <a href="#top" className="flex items-center gap-2">
              <Home className="w-5 h-5 text-accent-foreground" />
              <span className="font-serif text-2xl tracking-wide">Maison Variétés</span>
            </a>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm">
            {[
              { label: "Home", href: "#top" },
              { label: "Menu", href: "#categories" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="relative text-foreground/70 hover:text-foreground transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-px after:bg-accent-foreground hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <SelectionButton />
          </div>
        </nav>
      </header>

      {/* MOBILE MENU */}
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
            {[
              { label: "Home", href: "#top" },
              { label: "Menu", href: "#categories" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl py-3 border-b border-[#BDBA93]/30 text-[#1F1F1F] hover:text-[#BDBA93] transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </aside>
      </div>

      {/* HERO */}
      <section id="top" className="relative min-h-[88vh] flex items-center pt-36 md:pt-40 pb-10">
        <div
          className="absolute inset-0 -z-10"
          style={{ background: "var(--gradient-luxury)", opacity: 0.6 }}
        />
        {/* Floating blobs */}
        <div className="absolute top-20 -left-32 w-96 h-96 rounded-full blur-3xl opacity-40"
          style={{ background: "var(--gradient-champagne)" }} />
        <div className="absolute bottom-10 -right-32 w-96 h-96 rounded-full blur-3xl opacity-30"
          style={{ background: "var(--gradient-silver)" }} />

        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center relative">
          <div className="animate-fade-up text-center md:text-left">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-8 text-[#1F1F1F]">
              Your Everyday
              <br />
              <span className="italic">Go-To.</span>
            </h1>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Button
                size="lg"
                className="rounded-full px-8 h-14 text-base shadow-luxury hover:shadow-glow transition-all hover:scale-105"
                onClick={() => smoothScrollTo("categories", 80, 1100)}
              >
                Explore the Collection
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>

          </div>

          <div className="relative h-[540px] md:h-[630px]" style={{ perspective: "1000px" }}>
            <div
              className="absolute top-0 right-0 w-[68%] h-[52%] rounded-3xl overflow-hidden shadow-luxury animate-float"
              style={{ transform: `translateY(${scrollY * -0.08}px)` }}
            >
              <img src={heroCookies} alt="Stack of luxury cookies on silver platter" className="w-full h-full object-cover" />
            </div>
            <div
              className="absolute bottom-0 left-0 w-[54%] h-[55%] rounded-3xl overflow-hidden shadow-luxury animate-float"
              style={{ animationDelay: "-3s", transform: `translateY(${scrollY * -0.04}px)` }}
            >
              <img
                src={heroDrink.url}
                alt="Signature iced drinks lineup on marble counter"
                className="w-full h-full object-cover"
                style={{ objectPosition: "50% 60%", transform: "scale(1.05)" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SIGNATURE ITEMS */}
      <Section id="drinks" eyebrow="" title="Signature Items" subtitle="What makes us special" wide>
        <SwipeCarousel
          items={signatures}
          renderItem={(p, i) => (
            <SpecialCard
              product={p}
              fav={favs.has(p.id)}
              onAdd={() => quickAddCatalog(p)}
              onCustomize={() => setOpenSignatureAddOnsId(p.id)}
              onServing={
                p.hasServing ? () => setOpenSignatureServingId(p.id) : undefined
              }
              onFav={() => toggleFav(p.id)}
              delay={i * 0.1}
            />
          )}
        />
      </Section>

      {openSignatureAddOns && (
        <AddOnsModal
          product={openSignatureAddOns}
          onClose={() => setOpenSignatureAddOnsId(null)}
        />
      )}
      {openSignatureServing && (
        <ServingModal
          productId={openSignatureServing.id}
          productName={openSignatureServing.name}
          onClose={() => setOpenSignatureServingId(null)}
        />
      )}

      {/* BEST SELLERS */}
      <Section id="best-sellers" eyebrow="Most Requested" title="Best Sellers" wide>
        <SwipeCarousel
          items={bestSellers}
          renderItem={(p, i) => (
            <BestSellerCard
              product={p}
              fav={favs.has(p.id)}
              onAdd={() => quickAddCatalog(p)}
              onCustomize={() => setOpenBestSellerId(p.id)}
              onFav={() => toggleFav(p.id)}
              delay={i * 0.1}
            />
          )}
        />
      </Section>

      {openBestSeller && (
        <AddOnsModal
          product={openBestSeller}
          onClose={() => setOpenBestSellerId(null)}
        />
      )}

      {/* SPECIALS */}
      <Section id="special-items" eyebrow="" title="Specials" wide>
        <SwipeCarousel
          items={specials}
          renderItem={(p, i) => (
            <SpecialCard
              product={p}
              fav={favs.has(p.id)}
              onAdd={() => quickAddCatalog(p)}
              onCustomize={() => setOpenSpecialAddOnsId(p.id)}
              onServing={
                p.hasServing ? () => setOpenSpecialServingId(p.id) : undefined
              }
              onFav={() => toggleFav(p.id)}
              delay={i * 0.1}
            />
          )}
        />
      </Section>

      {openSpecialAddOns && (
        <AddOnsModal
          product={openSpecialAddOns}
          onClose={() => setOpenSpecialAddOnsId(null)}
        />
      )}
      {openSpecialServing && (
        <ServingModal
          productId={openSpecialServing.id}
          productName={openSpecialServing.name}
          onClose={() => setOpenSpecialServingId(null)}
        />
      )}

      {/* CATEGORIES */}
      <Section
        id="categories"
        eyebrow=""
        title="MENU"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Cookies", desc: "Soft and chewy, with crispy edges.", icon: Cookie, to: "/cookies" },
            { name: "Cakes", desc: "Moist, fluffy layers with the perfect balance of textures.", icon: Cake, to: "/cakes" },
            { name: "Coffee", desc: "Your daily cup of energy, served just the way you like it.", icon: Coffee, to: "/coffee" },
            { name: "Matcha", desc: "Rich, creamy, and smooth—paired with your favorite flavors.", icon: Leaf, to: "/matcha" },
            { name: "Seasonal Items", desc: "Our rotating collection of seasonal specials. ", icon: PenguinIcon, to: "/seasonal" },
          ].map((c) => {
            const Icon = c.icon;
            const seasonal = c.to === "/seasonal";
            return (
              <Link
                key={c.name}
                to={c.to}
                className={`group relative rounded-3xl overflow-hidden shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 p-6 flex flex-col items-start gap-4 ${seasonal ? "" : "glass"}`}
                style={seasonal ? { background: "#D3E2EE", border: "1px solid rgba(74, 52, 40, 0.12)" } : undefined}
              >
                {seasonal && <Snowfall />}
                <div className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center overflow-hidden" style={{ background: seasonal ? "#40312A" : "#BDBA93" }}>
                  <Icon className={seasonal ? "w-full h-full object-contain" : "w-6 h-6 text-[#1F1F1F]"} />
                </div>
                <div className="relative z-10">
                  <h3 className={`font-serif text-2xl mb-1 ${seasonal ? "text-[#4A3428]" : ""}`}>{c.name}</h3>
                  <p className={`text-sm leading-relaxed ${seasonal ? "text-[#4A3428]/80" : "text-muted-foreground"}`}>{c.desc}</p>
                </div>
                <span className={`relative z-10 mt-auto text-xs tracking-[0.2em] uppercase inline-flex ${seasonal ? "text-[#4A3428]" : "text-foreground/70"} items-center gap-1 group-hover:gap-2 transition-all`}>
                  Explore <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            );
          })}
        </div>
      </Section>



      {/* GALLERY */}
      <Section
        id="gallery"
        eyebrow="The Gallery"
        title="Moments in Silver"
        subtitle="what you receive from our kitchen"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
          {galleryImages.map((g, i) => (
            <div
              key={g.id}
              className={`${g.h} rounded-3xl overflow-hidden shadow-soft hover:shadow-luxury group cursor-pointer`}
            >
              <img
                src={g.src}
                data-product-id={g.id}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                style={{
                  transform: `scale(${selection.getSavedZoom(g.id)})`,
                  objectPosition: `${selection.getSavedPosition(g.id).x}% ${selection.getSavedPosition(g.id).y}%`,
                }}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* NEWSLETTER */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="relative rounded-[2.5rem] p-12 md:p-16 overflow-hidden shadow-luxury"
            style={{ background: "var(--gradient-luxury)" }}>
            <div className="absolute inset-0 shimmer-bg opacity-50" />
            <div className="relative text-center">
              <Mail className="w-8 h-8 mx-auto mb-6 opacity-70" />
              <h2 className="font-serif text-4xl md:text-5xl mb-4">Join the Maison</h2>
              <p className="text-muted-foreground max-w-md mx-auto mb-8">
                Quiet letters from our kitchen: new arrivals, private tastings, seasonal pours.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  toast.success("Welcome to the Maison.");
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <Input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="rounded-full h-12 px-6 bg-background/60 border-foreground/10 backdrop-blur"
                />
                <Button type="submit" className="rounded-full h-12 px-8 shadow-luxury">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="py-16 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-6">
              <Home className="w-5 h-5" />
              <span className="font-serif text-2xl">Maison Varietes</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Handcrafted cookies and slow-poured beverages, made with quiet attention.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href={SOCIAL.instagram.web}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SOCIAL.tiktok.web}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
                aria-label="TikTok"
              >
                <TikTok className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Cart drawer is provided globally by SelectionProvider */}
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  wide = false,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <section id={id} className="py-16 md:py-20 px-6 lg:px-8">
      <div className={`mx-auto ${wide ? "max-w-7xl lg:max-w-[95vw] xl:max-w-[1600px]" : "max-w-7xl"}`}>
        <div className={`text-center max-w-2xl mx-auto mb-10 ${wide ? "lg:mb-16" : ""}`}>
          {eyebrow && <div className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">{eyebrow}</div>}
          <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-3">{title}</h2>
          {subtitle && <p className="text-muted-foreground text-base leading-relaxed">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function ProductCard({
  product,
  fav,
  onAdd,
  onFav,
  delay = 0,
}: {
  product: Product;
  fav: boolean;
  onAdd: () => void;
  onFav: () => void;
  delay?: number;
}) {
  return (
    <div
      className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 animate-fade-up h-full flex flex-col"
      style={{ animationDelay: `${delay}s` }}
    >
      <button
        onClick={onFav}
        aria-label="Favorite"
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
      >
        <Heart
          className={`w-4 h-4 transition-all ${fav ? "fill-current scale-110" : ""}`}
          style={{ color: fav ? "var(--champagne)" : undefined }}
        />
      </button>
      <div className="aspect-[4/5] overflow-hidden shimmer-bg">
        {product.img ? (
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-serif text-sm tracking-[0.3em] uppercase text-muted-foreground/60">Your Photo</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="font-serif text-2xl">{product.name}</h3>
          <span className="font-serif text-xl">${product.price}</span>
        </div>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{product.desc}</p>
        <div className="mt-auto flex gap-2 flex-nowrap items-stretch">
          <button
            onClick={onAdd}
            className="flex-[5] min-w-0 h-11 px-3 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-[11px] tracking-[0.18em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:shadow-luxury transition-all hover:scale-[1.02]"
          >
            Add to Selection
          </button>
          <button
            className="flex-[2] min-w-0 h-11 px-3 rounded-full text-[#1F1F1F] text-[10px] tracking-[0.14em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:opacity-90 transition-all"
            style={{ background: "#BDBA93" }}
          >
            Add-ons
          </button>
        </div>
      </div>
    </div>
  );
}

function BestSellerCard({
  product,
  fav,
  onAdd,
  onCustomize,
  onFav,
  delay = 0,
}: {
  product: CatalogProduct;
  fav: boolean;
  onAdd: () => void;
  onCustomize: () => void;
  onFav: () => void;
  delay?: number;
}) {
  const { getSavedZoom, saveZoom, getSavedServing, getSavedPosition, getSavedRotate } = useSelection();
  const serving = product.hasServing
    ? (getSavedServing(product.id) as Serving) ?? "5-6"
    : undefined;
  const displayPrice = getProductPrice(product, serving);

  return (
    <div
      className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 animate-fade-up h-full flex flex-col"
      style={{ animationDelay: `${delay}s` }}
    >
      <button
        onClick={onFav}
        aria-label="Favorite"
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
      >
        <Heart
          className={`w-4 h-4 transition-all ${fav ? "fill-current scale-110" : ""}`}
          style={{ color: fav ? "var(--champagne)" : undefined }}
        />
      </button>
      <div className="aspect-[4/5] overflow-hidden shimmer-bg relative">
        {product.image ? (
          <img
                      data-product-id={product.id}
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300"
                      style={{
                        transform: `scale(${getSavedZoom(product.id)}) rotate(${getSavedRotate(product.id)}deg)`,
                        objectPosition: `${getSavedPosition(product.id).x}% ${getSavedPosition(product.id).y}%`
                      }}
                    />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-serif text-sm tracking-[0.3em] uppercase text-muted-foreground/60">Your Photo</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="font-serif text-2xl">{product.name}</h3>
          <span className="font-serif text-xl">${displayPrice.toFixed(2)}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{product.desc}</p>
        {product.preorder && (
          <p className="font-serif text-xs uppercase tracking-[0.25em] text-foreground mt-2 mb-5">
            {product.preorder}
          </p>
        )}
        <div className="mt-auto flex gap-2 flex-nowrap items-stretch">
          <button
            onClick={onAdd}
            className="flex-[5] min-w-0 h-11 px-3 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-[11px] tracking-[0.18em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:shadow-luxury transition-all hover:scale-[1.02]"
          >
            Add to Selection
          </button>
          <button
            onClick={onCustomize}
            className="flex-[2] min-w-0 h-11 px-3 rounded-full text-[#1F1F1F] text-[10px] tracking-[0.14em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:opacity-90 transition-all"
            style={{ background: "#BDBA93" }}
          >
            Add-ons
          </button>
        </div>
      </div>
    </div>
  );
}

function SpecialCard({
  product,
  fav,
  onAdd,
  onCustomize,
  onServing,
  onFav,
  delay = 0,
}: {
  product: CatalogProduct;
  fav: boolean;
  onAdd: () => void;
  onCustomize: () => void;
  onServing?: () => void;
  onFav: () => void;
  delay?: number;
}) {
  const { getSavedZoom, saveZoom, getSavedServing, getSavedPosition, getSavedRotate } = useSelection();
  const serving = product.hasServing
    ? (getSavedServing(product.id) as Serving) ?? "5-6"
    : undefined;
  const displayPrice = getProductPrice(product, serving);

  return (
    <div
      className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 animate-fade-up h-full flex flex-col"
      style={{ animationDelay: `${delay}s` }}
    >
      <button
        onClick={onFav}
        aria-label="Favorite"
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass flex items-center justify-center hover:shadow-glow transition-all"
      >
        <Heart
          className={`w-4 h-4 transition-all ${fav ? "fill-current scale-110" : ""}`}
          style={{ color: fav ? "var(--champagne)" : undefined }}
        />
      </button>
      <div className="aspect-[4/5] overflow-hidden shimmer-bg relative">
        {product.image ? (
          <img
                      data-product-id={product.id}
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-300"
                      style={{
                        transform: `scale(${getSavedZoom(product.id)}) rotate(${getSavedRotate(product.id)}deg)`,
                        objectPosition: `${getSavedPosition(product.id).x}% ${getSavedPosition(product.id).y}%`
                      }}
                    />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="font-serif text-sm tracking-[0.3em] uppercase text-muted-foreground/60">Your Photo</span>
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="font-serif text-2xl">{product.name}</h3>
          <span className="font-serif text-xl">${displayPrice.toFixed(2)}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{product.desc}</p>
        {product.preorder && (
          <p className="font-serif text-xs uppercase tracking-[0.25em] text-foreground mt-2 mb-5">
            {product.preorder}
          </p>
        )}
        {product.id === "triple-chocolate" && (
          <p className="text-sm text-muted-foreground font-medium mb-5">serves 1-2</p>
        )}
        <div className="mt-auto flex flex-col gap-2">
          <div className="flex gap-2 flex-nowrap items-stretch">
            <button
              onClick={onAdd}
              className="flex-[5] min-w-0 h-11 px-3 rounded-full bg-primary text-primary-foreground text-[10px] sm:text-[11px] tracking-[0.18em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:shadow-luxury transition-all hover:scale-[1.02]"
            >
              Add to Selection
            </button>
            <button
              onClick={onCustomize}
              className="flex-[2] min-w-0 h-11 px-3 rounded-full text-[#1F1F1F] text-[10px] tracking-[0.14em] uppercase whitespace-nowrap inline-flex items-center justify-center leading-none hover:opacity-90 transition-all"
              style={{ background: "#BDBA93" }}
            >
              Add-ons
            </button>
          </div>
          {onServing && (
            <button
              onClick={onServing}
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
}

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

function SwipeCarousel<T extends { id: string }>({
  items,
  renderItem,
}: {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
}) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let bestDist = Infinity;
        Array.from(el.children).forEach((child, i) => {
          const c = child as HTMLElement;
          const mid = c.offsetLeft + c.offsetWidth / 2;
          const d = Math.abs(mid - center);
          if (d < bestDist) {
            bestDist = d;
            best = i;
          }
        });
        setActive(best);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items.length]);

  const scrollTo = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[i] as HTMLElement | undefined;
    if (!child) return;
    const left = child.offsetLeft - (el.clientWidth - child.offsetWidth) / 2;
    el.scrollTo({ left, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        className="flex gap-6 lg:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 px-[10%] md:px-[20%] lg:px-4 items-stretch [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <div
            key={item.id + i}
            className="snap-center lg:snap-start shrink-0 w-full sm:w-[70%] md:w-[55%] lg:w-[30%] xl:w-[27%] flex"
          >
            {renderItem(item, i)}
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-1.5 rounded-full transition-all ${
              i === active ? "w-8 bg-foreground/80" : "w-1.5 bg-foreground/25 hover:bg-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
