import { useState } from 'react';
import { BatteryCharging, Lightbulb, Wrench } from 'lucide-react';
import type { Product } from '../data/products';

interface ProductVisualProps {
  product: Pick<Product, 'name' | 'sku' | 'brand' | 'image' | 'imageAlt' | 'visualVariant' | 'category'>;
  className?: string;
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (product.visualVariant === 'battery-cad') {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-[#14161B] flex items-center justify-center p-6 ${className}`}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 45%, rgba(220,38,38,0.18), transparent 65%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 24px 24px, 24px 24px',
          }}
        />
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 w-full h-full max-w-[260px]"
          role="img"
          aria-label={product.imageAlt}
        >
          {/* Battery Case */}
          <rect x="44" y="54" width="232" height="132" rx="6" fill="#1C1F26" stroke="#3A3F4B" strokeWidth="2.5" />
          <rect x="44" y="54" width="232" height="28" rx="4" fill="#252932" stroke="#3A3F4B" strokeWidth="2" />
          {/* Positive & Negative Terminals */}
          <rect x="74" y="34" width="26" height="20" rx="3" fill="#DC2626" />
          <rect x="220" y="34" width="26" height="20" rx="3" fill="#64748B" />
          <text x="87" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
            +
          </text>
          <text x="233" y="49" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
            -
          </text>
          {/* Red Accent Stripe */}
          <rect x="60" y="98" width="200" height="6" fill="#DC2626" />
          {/* Technical Spec Label */}
          <rect x="60" y="114" width="200" height="54" rx="3" fill="#111318" stroke="#2D323E" strokeWidth="1.5" />
          <text x="72" y="136" fill="#F4F5F7" fontSize="14" fontWeight="700" fontFamily="monospace">
            {product.brand.toUpperCase()} AGM 12V
          </text>
          <text x="72" y="156" fill="#A1A7B4" fontSize="11" fontFamily="monospace">
            {product.sku}
          </text>
          <BatteryCharging x="226" y="125" width="24" height="24" stroke="#EF4444" />
        </svg>
      </div>
    );
  }

  if (product.visualVariant === 'lighting-cad') {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-[#14161B] flex items-center justify-center p-6 ${className}`}
      >
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 60% 45%, rgba(239,68,68,0.16), transparent 60%), linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 24px 24px, 24px 24px',
          }}
        />
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 w-full h-full max-w-[260px]"
          role="img"
          aria-label={product.imageAlt}
        >
          {/* Beam Projection Cone */}
          <polygon points="180,95 305,48 305,142" fill="url(#beamGrad)" opacity="0.55" />
          <defs>
            <linearGradient id="beamGrad" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#F8FAFC" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Igniter Box */}
          <rect x="44" y="68" width="66" height="62" rx="4" fill="#1F232B" stroke="#475569" strokeWidth="2" />
          <rect x="52" y="78" width="50" height="8" fill="#DC2626" />
          <text x="77" y="108" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontFamily="monospace">
            ECE R99
          </text>
          {/* Collar */}
          <rect x="110" y="82" width="22" height="34" rx="2" fill="#475569" />
          {/* Quartz Arc Tube */}
          <rect x="132" y="89" width="52" height="20" rx="10" fill="#0F172A" stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="158" cy="99" rx="12" ry="5" fill="#F8FAFC" />
          <text x="44" y="176" fill="#A1A7B4" fontSize="12" fontFamily="monospace">
            {product.sku} · 12V ROAD LEGAL
          </text>
          <Lightbulb x="242" y="154" width="22" height="22" stroke="#EF4444" />
        </svg>
      </div>
    );
  }

  if (imgError) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-[#14161B] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Wrench className="w-8 h-8 text-[#DC2626] mb-2" aria-hidden="true" />
        <p className="text-sm font-medium text-[#F4F5F7] line-clamp-2">{product.name}</p>
        <p className="text-sm font-sku text-[#A1A7B4] mt-1">{product.sku}</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full aspect-[4/3] overflow-hidden bg-[#14161B] ${className}`}>
      <img
        src={product.image}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14161B]/65 via-transparent to-transparent"
      />
    </div>
  );
}
