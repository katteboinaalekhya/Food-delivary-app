import { useEffect, useState } from 'react';
import type { MenuItem } from '../types';

interface FoodVisualProps {
  imageUrl?: string;
  artworkKey: MenuItem['artworkKey'];
  alt: string;
  className?: string;
}

const ARTWORK_PALETTE: Record<
  MenuItem['artworkKey'],
  { bg: string; plate: string; accent: string; label: string }
> = {
  pizza: {
    bg: 'from-[#F7EFE6] to-[#EDE1D2]',
    plate: '#FFFFFF',
    accent: '#E84A27',
    label: 'Wood-Fired Bake',
  },
  biryani: {
    bg: 'from-[#F6EFE2] to-[#E8DCC4]',
    plate: '#FFFDF8',
    accent: '#C97B1D',
    label: 'Aromatic Dum Bowl',
  },
  burger: {
    bg: 'from-[#F4ECE4] to-[#E7D8C9]',
    plate: '#FFFFFF',
    accent: '#B94A22',
    label: 'Griddled Special',
  },
  ramen: {
    bg: 'from-[#EFECE8] to-[#DFDAD3]',
    plate: '#23201E',
    accent: '#D96B27',
    label: 'Craft Broth Bowl',
  },
  dosa: {
    bg: 'from-[#F5F0E3] to-[#E9DFC8]',
    plate: '#FFFDF9',
    accent: '#B86E14',
    label: 'Tiffin Classic',
  },
  grill: {
    bg: 'from-[#F5EBE6] to-[#E8D7CE]',
    plate: '#FFFFFF',
    accent: '#C94426',
    label: 'Charcoal Grill',
  },
  dessert: {
    bg: 'from-[#F5ECF0] to-[#EADBE2]',
    plate: '#FFFFFF',
    accent: '#8E3B5A',
    label: 'Patisserie Sweet',
  },
  drink: {
    bg: 'from-[#ECF2EE] to-[#DAE6DE]',
    plate: '#FFFFFF',
    accent: '#2D6A4F',
    label: 'Craft Beverage',
  },
  salad: {
    bg: 'from-[#EEF3EB] to-[#DCE7D6]',
    plate: '#FFFFFF',
    accent: '#3F7D3A',
    label: 'Fresh Mezze',
  },
};

function DishArtworkSvg({
  artworkKey,
  accent,
  plate,
}: {
  artworkKey: MenuItem['artworkKey'];
  accent: string;
  plate: string;
}) {
  return (
    <svg
      viewBox="0 0 200 150"
      className="h-full w-full"
      aria-hidden="true"
    >
      <circle
        cx="100"
        cy="75"
        r="50"
        fill={plate}
        stroke="#D8D2C9"
        strokeWidth="1.5"
      />
      <circle
        cx="100"
        cy="75"
        r="39"
        fill="none"
        stroke="#EAE5DC"
        strokeWidth="1"
      />
      {artworkKey === 'pizza' && (
        <g>
          <circle cx="100" cy="75" r="32" fill="#E6A15C" />
          <circle cx="100" cy="75" r="26" fill={accent} opacity="0.9" />
          <circle cx="90" cy="67" r="5" fill="#FFF7EB" />
          <circle cx="111" cy="70" r="5" fill="#FFF7EB" />
          <circle cx="98" cy="88" r="5" fill="#FFF7EB" />
          <path d="M98 73 Q104 66 107 74 Q101 79 98 73Z" fill="#2F6F3E" />
        </g>
      )}
      {artworkKey === 'biryani' && (
        <g>
          <ellipse cx="100" cy="77" rx="30" ry="24" fill="#E8B85C" />
          <path
            d="M78 74 Q100 60 122 74"
            stroke="#8B4513"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="91" cy="72" r="3.5" fill="#FFF5E1" />
          <circle cx="108" cy="70" r="3.5" fill="#FFF5E1" />
          <path d="M97 65 Q102 58 106 66 Z" fill="#2F6F3E" />
        </g>
      )}
      {artworkKey === 'burger' && (
        <g>
          <path d="M74 68 C74 52, 126 52, 126 68 Z" fill="#D9944A" />
          <rect x="72" y="69" width="56" height="5" rx="2.5" fill="#4C8C3A" />
          <rect x="73" y="74" width="54" height="8" rx="3" fill="#5E3524" />
          <path d="M75 74 L92 81 L108 74 L124 81" stroke="#F4B942" strokeWidth="3" fill="none" />
          <rect x="76" y="83" width="48" height="8" rx="4" fill="#D9944A" />
        </g>
      )}
      {artworkKey === 'ramen' && (
        <g>
          <circle cx="100" cy="75" r="31" fill="#F2DEC0" />
          <path
            d="M76 78 Q88 70 100 78 T124 78"
            stroke="#D19A45"
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="90" cy="68" r="7" fill="#FFFDF9" />
          <circle cx="90" cy="68" r="3.5" fill="#F29F05" />
          <ellipse cx="112" cy="70" rx="8" ry="6" fill="#8C4A32" />
        </g>
      )}
      {artworkKey === 'dosa' && (
        <g>
          <polygon points="70,84 128,58 122,92" fill="#D89843" />
          <circle cx="80" cy="63" r="8" fill="#F5F3EE" stroke="#DDD6C8" />
          <circle cx="116" cy="90" r="9" fill={accent} opacity="0.88" />
        </g>
      )}
      {artworkKey === 'grill' && (
        <g>
          <rect x="78" y="62" width="44" height="10" rx="5" fill={accent} />
          <rect x="78" y="77" width="44" height="10" rx="5" fill="#B55B2B" />
          <line x1="88" y1="62" x2="88" y2="87" stroke="#4D2414" strokeWidth="1.5" />
          <line x1="100" y1="62" x2="100" y2="87" stroke="#4D2414" strokeWidth="1.5" />
          <line x1="112" y1="62" x2="112" y2="87" stroke="#4D2414" strokeWidth="1.5" />
        </g>
      )}
      {artworkKey === 'dessert' && (
        <g>
          <rect x="80" y="64" width="40" height="24" rx="4" fill="#E8D2B5" />
          <rect x="80" y="64" width="40" height="7" rx="3" fill={accent} />
          <circle cx="100" cy="59" r="4.5" fill="#C93B2B" />
        </g>
      )}
      {artworkKey === 'drink' && (
        <g>
          <rect x="86" y="54" width="28" height="40" rx="5" fill="#F5EFE6" stroke="#C8C0B4" strokeWidth="1.5" />
          <rect x="88" y="64" width="24" height="28" rx="3" fill={accent} opacity="0.85" />
          <line x1="105" y1="45" x2="98" y2="70" stroke="#4A453F" strokeWidth="2" />
        </g>
      )}
      {artworkKey === 'salad' && (
        <g>
          <circle cx="92" cy="72" r="12" fill="#5A8F49" />
          <circle cx="109" cy="70" r="11" fill="#74A858" />
          <circle cx="101" cy="83" r="12" fill="#467638" />
          <circle cx="97" cy="74" r="3.5" fill="#E84A27" />
          <circle cx="108" cy="79" r="3.5" fill="#E84A27" />
        </g>
      )}
    </svg>
  );
}

export function FoodVisual({
  imageUrl,
  artworkKey,
  alt,
  className = '',
}: FoodVisualProps) {
  const [imgError, setImgError] = useState(false);
  const palette = ARTWORK_PALETTE[artworkKey] ?? ARTWORK_PALETTE.grill;

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  if (imageUrl && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#F3F1ED] ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br ${palette.bg} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="h-[78%] w-[78%]">
        <DishArtworkSvg
          artworkKey={artworkKey}
          accent={palette.accent}
          plate={palette.plate}
        />
      </div>
      <span className="pb-2 text-[11px] font-medium tracking-wide text-[#6B6661]">
        {palette.label}
      </span>
    </div>
  );
}

export function DietaryIndicator({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B6661]"
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${
          isVeg ? 'border-[#15803D]' : 'border-[#B91C1C]'
        }`}
        aria-hidden="true"
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isVeg ? 'bg-[#15803D]' : 'bg-[#B91C1C]'
          }`}
        />
      </span>
      <span>{isVeg ? 'Veg' : 'Non-Veg'}</span>
    </span>
  );
}
