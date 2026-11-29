/**
 * Seasonal Items icon: the illustrated penguin face, used exactly as supplied
 * (no redraw, no recolour). Served from public/assets/seasonal-penguin.jpg so
 * it ships inside the build and resolves after publishing.
 */
export function PenguinIcon({ className = "" }: { className?: string }) {
  return (
    <img
      src="/assets/seasonal-penguin.jpg"
      alt="Maison Variétés penguin"
      className={className}
    />
  );
}
