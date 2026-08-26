// Custom flat line-art SVG illustrations, drawn in the brand palette.
// Each represents a destination motif without relying on external images.

export function DestinationArt({ type, className = "" }) {
  const common = "w-full h-full";
  switch (type) {
    case "dome":
      return (
        <svg viewBox="0 0 200 140" className={`${common} ${className}`}>
          <path d="M0 120 H200" stroke="#1E6F73" strokeWidth="2" opacity="0.15" />
          <path d="M60 120 V70 Q100 20 140 70 V120 Z" fill="#3E9C9A" opacity="0.85" />
          <path d="M60 120 V70 Q100 20 140 70 V120" fill="none" stroke="#175A5D" strokeWidth="2.5" />
          <path d="M75 70 Q100 40 125 70" fill="none" stroke="#FBF6ED" strokeWidth="2" opacity="0.7" />
          <path d="M85 70 Q100 55 115 70" fill="none" stroke="#FBF6ED" strokeWidth="2" opacity="0.7" />
          <rect x="94" y="8" width="4" height="20" fill="#C9A15A" />
          <circle cx="96" cy="8" r="4" fill="#E8935C" />
          <rect x="40" y="120" width="120" height="10" rx="2" fill="#D97840" opacity="0.5" />
        </svg>
      );
    case "minaret":
      return (
        <svg viewBox="0 0 200 140" className={`${common} ${className}`}>
          <path d="M0 122 H200" stroke="#1E6F73" strokeWidth="2" opacity="0.15" />
          <rect x="85" y="35" width="24" height="87" fill="#EDA76D" opacity="0.9" />
          <path d="M85 35 L97 12 L109 35 Z" fill="#1E6F73" />
          <rect x="90" y="55" width="14" height="18" rx="2" fill="#FBF6ED" opacity="0.8" />
          <rect x="60" y="95" width="18" height="27" fill="#F3C296" />
          <rect x="116" y="95" width="18" height="27" fill="#F3C296" />
          <path d="M60 95 L69 82 L78 95 Z" fill="#175A5D" />
          <path d="M116 95 L125 82 L134 95 Z" fill="#175A5D" />
        </svg>
      );
    case "city":
      return (
        <svg viewBox="0 0 200 140" className={`${common} ${className}`}>
          <path d="M0 125 H200" stroke="#1E6F73" strokeWidth="2" opacity="0.15" />
          <rect x="40" y="70" width="18" height="55" fill="#3E9C9A" opacity="0.85" />
          <rect x="65" y="50" width="20" height="75" fill="#1E6F73" />
          <polygon points="75,15 85,50 65,50" fill="#175A5D" />
          <rect x="95" y="85" width="16" height="40" fill="#E8935C" opacity="0.8" />
          <rect x="120" y="60" width="18" height="65" fill="#3E9C9A" opacity="0.85" />
          <rect x="145" y="95" width="16" height="30" fill="#1E6F73" opacity="0.7" />
          <rect x="71" y="58" width="3" height="6" fill="#FBF6ED" opacity="0.6" />
          <rect x="78" y="58" width="3" height="6" fill="#FBF6ED" opacity="0.6" />
        </svg>
      );
    case "bosphorus":
      return (
        <svg viewBox="0 0 200 140" className={`${common} ${className}`}>
          <path d="M0 110 Q100 95 200 110 V125 H0 Z" fill="#3E9C9A" opacity="0.35" />
          <circle cx="100" cy="55" r="20" fill="#1E6F73" opacity="0.85" />
          <path d="M80 55 Q100 30 120 55" fill="none" stroke="#175A5D" strokeWidth="2.5" />
          <path d="M96 40 L100 15 L104 40" fill="#C9A15A" />
          <path d="M60 100 Q100 80 140 100" fill="none" stroke="#D97840" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
        </svg>
      );
    case "beach":
      return (
        <svg viewBox="0 0 200 140" className={`${common} ${className}`}>
          <path d="M0 100 Q100 85 200 100 V140 H0 Z" fill="#3E9C9A" opacity="0.4" />
          <circle cx="150" cy="35" r="16" fill="#EDA76D" />
          <path d="M60 100 Q65 55 90 45" fill="none" stroke="#175A5D" strokeWidth="3" strokeLinecap="round" />
          <path d="M65 60 Q80 55 90 45" fill="none" stroke="#3E9C9A" strokeWidth="4" strokeLinecap="round" />
          <path d="M63 72 Q80 68 90 45" fill="none" stroke="#3E9C9A" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 100 Q80 90 100 100" fill="none" stroke="#D97840" strokeWidth="2" opacity="0.6" />
        </svg>
      );
    case "tower":
      return (
        <svg viewBox="0 0 200 140" className={`${common} ${className}`}>
          <path d="M0 125 H200" stroke="#1E6F73" strokeWidth="2" opacity="0.15" />
          <path d="M92 125 L96 60 L100 20 L104 60 L108 125" fill="none" stroke="#175A5D" strokeWidth="3" />
          <path d="M85 100 H115 M88 80 H112 M96 40 H104" stroke="#3E9C9A" strokeWidth="2.5" />
          <path d="M75 125 H125" stroke="#175A5D" strokeWidth="3" />
        </svg>
      );
    default:
      return null;
  }
}

export function PlaneRoute({ className = "" }) {
  return (
    <svg viewBox="0 0 320 40" className={className} fill="none">
      <path
        d="M4 32 Q160 -10 316 32"
        stroke="#C9A15A"
        strokeWidth="2"
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
      <circle cx="4" cy="32" r="4" fill="#1E6F73" />
      <circle cx="316" cy="32" r="4" fill="#E8935C" />
      <g transform="translate(150, 2) rotate(20)">
        <path d="M0 8 L20 8 L28 0 L32 0 L26 8 L32 8 L36 4 L38 4 L36 10 L38 16 L36 16 L32 12 L26 12 L32 20 L28 20 L20 12 L0 12 Z" fill="#1E6F73" />
      </g>
    </svg>
  );
}
