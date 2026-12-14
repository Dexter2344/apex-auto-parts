import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';

export function ParallaxProductStage() {
  const { addToCart } = useStore();
  const featured = PRODUCTS.find((p) => p.id === 'brembo-gt-6pot-kit') || PRODUCTS[1];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-y * 9).toFixed(2)),
      ry: Number((x * 9).toFixed(2)),
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 apex-shadow flex flex-col justify-between gap-6"
      style={{ perspective: '1100px' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-[#EF4444]">Featured Performance Hardware</p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F5F7] mt-1">
            {featured.name}
          </h2>
        </div>
        <span className="font-sku text-sm text-[#A1A7B4]">{featured.sku}</span>
      </div>

      <div
        className="relative rounded-md overflow-hidden border border-[#2C303D] bg-[#14161B] aspect-[4/3] transition-transform duration-200 ease-out"
        style={{
          transform: reducedMotion
            ? 'none'
            : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(12px)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <img
          src={featured.image}
          alt={featured.imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-transparent to-transparent"
        />
        <div
          className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4"
          style={{ transform: reducedMotion ? 'none' : 'translateZ(26px)' }}
        >
          <div>
            <p className="text-sm text-[#FBBF24] font-medium">{featured.stockLabel}</p>
            <p className="font-sku text-2xl font-bold text-white tabular-slashed mt-0.5">
              £{featured.price.toFixed(2)}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-[#D1D5DF]">
            <ShieldCheck className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
            <span>365×34mm Floating 2-Piece</span>
          </div>
        </div>
      </div>

      <p className="text-sm sm:text-base text-[#A1A7B4] leading-relaxed">{featured.description}</p>

      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#232630]">
        <button
          type="button"
          onClick={() => addToCart(featured, 1)}
          className="venom-cta px-5 py-3 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
          <span>Add Kit to Basket</span>
        </button>
        <Link
          to={`/product/${featured.id}`}
          className="px-5 py-3 rounded-md border border-[#2E323D] bg-[#17191E] hover:border-[#DC2626] text-sm font-semibold text-[#F4F5F7] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
        >
          <span>Full Spec Sheet</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
