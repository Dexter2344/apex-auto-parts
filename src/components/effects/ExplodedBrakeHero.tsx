import { useEffect, useState } from 'react';
import { Layers } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/products';

const ASSEMBLY_LAYERS = [
  {
    index: '01',
    name: '6-Piston Monoblock Caliper',
    detail: 'Forged alloy · Radial mount',
    baseShift: -32,
  },
  {
    index: '02',
    name: 'Ceramic Friction Pad Set',
    detail: 'Low-dust · 900°C rated',
    baseShift: -10,
  },
  {
    index: '03',
    name: '365mm Slotted Carbon Rotor',
    detail: 'Directionally vented vanes',
    baseShift: 12,
  },
  {
    index: '04',
    name: 'Billet Hub & ARP Studs',
    detail: 'CNC 7075-T6 bell',
    baseShift: 34,
  },
];

export function ExplodedBrakeHero() {
  const [explodeFactor, setExplodeFactor] = useState(0.25);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      setExplodeFactor(0.4);
      return;
    }

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const ratio = Math.min(1, Math.max(0.15, window.scrollY / 420 + 0.18));
        setExplodeFactor(ratio);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="bg-[#121418]/92 backdrop-blur-md border border-[#272A34] rounded-lg p-5 sm:p-6 apex-shadow">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#252832]">
        <div className="flex items-center gap-2.5">
          <Layers className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
          <span className="text-base font-semibold text-[#F4F5F7]">Exploded Assembly View</span>
        </div>
        <button
          type="button"
          onClick={() => setExplodeFactor((v) => (v > 0.65 ? 0.18 : 1))}
          className="text-sm font-medium text-[#EF4444] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
        >
          {explodeFactor > 0.65 ? 'Collapse Layers' : 'Expand Layers'}
        </button>
      </div>

      {/* Layered visual with scroll-driven axial separation */}
      <div className="relative mt-4 rounded-md overflow-hidden bg-[#0E1014] border border-[#232630] aspect-[4/3] flex items-center justify-center">
        <img
          src={GENERATED_IMAGES.brakeKit}
          alt="Exploded view of Brembo 6-piston brake caliper and slotted rotor"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-300"
          style={{
            transform: reducedMotion ? 'none' : `scale(${1 + explodeFactor * 0.06})`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-[#0B0C0E]/20 to-transparent"
        />

        {/* Floating precision callout stack separating on scroll */}
        <div className="absolute inset-x-3 bottom-3 space-y-1.5">
          {ASSEMBLY_LAYERS.map((layer) => {
            const offset = reducedMotion ? 0 : Math.round(layer.baseShift * (explodeFactor - 0.15) * 0.25);
            return (
              <div
                key={layer.index}
                style={{
                  transform: `translate3d(${offset}px, 0, 0)`,
                }}
                className="flex items-center justify-between gap-3 px-3 py-1.5 rounded bg-[#111318]/92 border border-[#2C303D] text-sm transition-transform duration-150"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-sku text-[#EF4444] font-semibold shrink-0">{layer.index}</span>
                  <span className="text-[#F4F5F7] font-medium truncate">{layer.name}</span>
                </div>
                <span className="hidden sm:inline text-sm text-[#A1A7B4] whitespace-nowrap shrink-0">
                  {layer.detail}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-3 text-sm text-[#A1A7B4]">
        Scroll or click Expand Layers to inspect caliper, pad, rotor, and hub clearances.
      </p>
    </div>
  );
}
