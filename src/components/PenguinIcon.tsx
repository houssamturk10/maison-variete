/**
 * Penguin-face icon for the Seasonal Items category.
 * Two rounded white lobes over a wide rounded body, with the eyes and beak
 * cut out in the tile's brown (#4A3428) so they read as negative space.
 */
export function PenguinIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      {/* white silhouette: two lobes + rounded body */}
      <ellipse cx="21" cy="25" rx="10" ry="13" fill="#FFFFFF" />
      <ellipse cx="43" cy="25" rx="10" ry="13" fill="#FFFFFF" />
      <ellipse cx="32" cy="40" rx="23" ry="11" fill="#FFFFFF" />

      {/* beak, cut out of the body */}
      <path
        fill="#4A3428"
        d="M25.5 26q6.5 3.5 13 0 2 4 1 8-2.5 5.5-7.5 5.5T24.5 34q-1-4 1-8Z"
      />

      {/* eyes */}
      <circle cx="21" cy="32" r="2.7" fill="#4A3428" />
      <circle cx="43" cy="32" r="2.7" fill="#4A3428" />
    </svg>
  );
}
