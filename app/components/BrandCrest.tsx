interface BrandCrestProps {
  size?: number;
}

export default function BrandCrest({ size = 46 }: BrandCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: "block", width: "100%", height: "100%" }}
    >
      <defs>
        <linearGradient id="bhadohiGold" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6C687" />
          <stop offset="50%" stopColor="#CAA05C" />
          <stop offset="100%" stopColor="#9E7636" />
        </linearGradient>
      </defs>
      {/* Outer Heritage Octagonal Frame */}
      <polygon
        points="32,4 52,12 60,32 52,52 32,60 12,52 4,32 12,12"
        stroke="url(#bhadohiGold)"
        strokeWidth="2"
        fill="rgba(202, 160, 92, 0.08)"
      />
      {/* Inner Woven Border */}
      <polygon
        points="32,10 47,17 54,32 47,47 32,54 17,47 10,32 17,17"
        stroke="url(#bhadohiGold)"
        strokeWidth="1.2"
        strokeDasharray="2 2"
      />
      {/* Central Carpet Medallion Diamond */}
      <polygon
        points="32,16 48,32 32,48 16,32"
        stroke="url(#bhadohiGold)"
        strokeWidth="1.8"
        fill="rgba(202, 160, 92, 0.14)"
      />
      {/* Inner Knot Motifs */}
      <polygon
        points="32,22 42,32 32,42 22,32"
        stroke="url(#bhadohiGold)"
        strokeWidth="1.3"
      />
      <circle cx="32" cy="32" r="3.2" fill="url(#bhadohiGold)" />
      {/* Corner Loom Accents */}
      <circle cx="32" cy="10" r="1.6" fill="url(#bhadohiGold)" />
      <circle cx="54" cy="32" r="1.6" fill="url(#bhadohiGold)" />
      <circle cx="32" cy="54" r="1.6" fill="url(#bhadohiGold)" />
      <circle cx="10" cy="32" r="1.6" fill="url(#bhadohiGold)" />
    </svg>
  );
}
