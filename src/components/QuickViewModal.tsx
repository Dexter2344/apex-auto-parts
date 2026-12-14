import { useEffect, useState } from 'react';
import { ArrowRight, Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
  }, [quickViewProduct?.id]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const saved = isWishlisted(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative w-full max-w-3xl bg-[#121418] border border-[#272A34] rounded-lg overflow-hidden apex-shadow max-h-[90svh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-md bg-[#1D2027] border border-[#2F3340] text-[#F4F5F7] hover:border-[#DC2626] flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-[#14161B] flex items-center justify-center">
            <ProductVisual product={quickViewProduct} className="h-full" />
          </div>

          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 text-sm text-[#A1A7B4] pr-10">
              <span className="font-semibold text-[#EF4444]">{quickViewProduct.brand}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sku">{quickViewProduct.sku}</span>
            </div>

            <h2 id="quick-view-title" className="font-display text-3xl font-bold text-[#F4F5F7] leading-tight">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#F4F5F7] font-sku tabular-slashed">
                £{quickViewProduct.price.toFixed(2)}
              </span>
              {quickViewProduct.wasPrice && (
                <span className="text-base text-[#858B99] line-through font-sku tabular-slashed">
                  £{quickViewProduct.wasPrice.toFixed(2)}
                </span>
              )}
              <span className="text-sm text-[#A1A7B4]">incl. UK VAT</span>
            </div>

            <p className="text-sm text-[#C4C9D4] leading-relaxed">{quickViewProduct.shortDescription}</p>

            <div className="space-y-2 py-3 border-y border-[#262933] text-sm">
              <div className="flex items-center gap-2 text-[#4ADE80]">
                <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{quickViewProduct.stockLabel}</span>
              </div>
              <div className="flex items-center gap-2 text-[#C4C9D4]">
                <ShieldCheck className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
                <span>{quickViewProduct.warranty}</span>
              </div>
              <div className="flex items-center gap-2 text-[#C4C9D4]">
                <Check className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
                <span>
                  Fits{' '}
                  {quickViewProduct.compatibility
                    .slice(0, 2)
                    .map((c) => `${c.make} ${c.model}`)
                    .join(', ')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center border border-[#2E323D] rounded-md bg-[#17191E]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#F4F5F7] hover:text-[#EF4444] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-sku text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(quickViewProduct.stockCount, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-11 flex items-center justify-center text-[#F4F5F7] hover:text-[#EF4444] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, qty);
                  setQuickViewProduct(null);
                }}
                className="venom-cta flex-1 px-5 py-3 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id, quickViewProduct.name)}
                aria-label="Save to wishlist"
                className={`w-11 h-11 rounded-md border flex items-center justify-center cursor-pointer ${
                  saved
                    ? 'border-[#DC2626] text-[#EF4444] bg-[#1E1619]'
                    : 'border-[#2E323D] text-[#A1A7B4] hover:border-[#DC2626]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-[#EF4444]' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.id}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#EF4444] hover:text-white transition-colors pt-1 whitespace-nowrap"
            >
              <span>View full specs &amp; compatibility chart</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
