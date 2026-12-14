import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Wrench,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { productMatchesVehicle } from '../lib/api';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, toggleWishlist, isWishlisted, activeVehicle } = useStore();
  const [qty, setQty] = useState(1);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold text-[#F4F5F7]">Part Not Found</h1>
        <p className="text-base text-[#A1A7B4]">The SKU or product link you requested is unavailable.</p>
        <Link
          to="/shop"
          className="venom-cta inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#DC2626] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Catalogue</span>
        </Link>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const fitsActiveVehicle = activeVehicle
    ? productMatchesVehicle(product, activeVehicle.make, activeVehicle.model, activeVehicle.year)
    : null;
  const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const savings = product.wasPrice ? product.wasPrice - product.price : 0;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm text-[#A1A7B4] hover:text-white mb-6"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Parts Catalogue</span>
        </Link>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 lg:sticky lg:top-24 rounded-lg overflow-hidden border border-[#262933] bg-[#14161B] apex-shadow">
            <ProductVisual product={product} />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-sm text-[#A1A7B4]">
              <Link
                to={`/shop?brand=${encodeURIComponent(product.brand)}`}
                className="font-semibold text-[#EF4444] hover:underline"
              >
                {product.brand}
              </Link>
              <span aria-hidden="true">·</span>
              <span className="font-sku">SKU: {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sku">OEM Ref: {product.oemRef}</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 text-sm">
              <div className="flex items-center gap-1 text-[#EF4444]">
                <Star className="w-4 h-4 fill-[#EF4444]" aria-hidden="true" />
                <span className="font-semibold text-[#F4F5F7] font-sku">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-[#A1A7B4] tabular-slashed">{product.reviewsCount} verified UK driver reviews</span>
            </div>

            <div className="flex flex-wrap items-baseline gap-3 pb-5 border-b border-[#22252E]">
              <span className="text-3xl sm:text-4xl font-bold text-white font-sku tabular-slashed">
                £{product.price.toFixed(2)}
              </span>
              {product.wasPrice && (
                <>
                  <span className="text-lg text-[#858B99] line-through font-sku tabular-slashed">
                    £{product.wasPrice.toFixed(2)}
                  </span>
                  <span className="text-sm font-semibold text-[#4ADE80] font-sku">
                    Save £{savings.toFixed(2)}
                  </span>
                </>
              )}
              <span className="text-sm text-[#A1A7B4]">incl. 20% UK VAT</span>
            </div>

            {/* Active Vehicle Fitment Status */}
            {activeVehicle ? (
              <div
                className={`rounded-md border p-4 text-sm flex items-center justify-between gap-3 ${
                  fitsActiveVehicle
                    ? 'bg-[#121B16] border-[#22C55E]/40 text-[#86EFAC]'
                    : 'bg-[#1E1416] border-[#EF4444]/40 text-[#FCA5A5]'
                }`}
              >
                <span>
                  {fitsActiveVehicle
                    ? `Confirmed fitment for ${activeVehicle.vehicleLabel} (${activeVehicle.regPlate || activeVehicle.engine})`
                    : `Not listed for ${activeVehicle.vehicleLabel} — check compatibility table below`}
                </span>
                <Link to="/fitment" className="text-white underline whitespace-nowrap shrink-0">
                  Change Car
                </Link>
              </div>
            ) : (
              <div className="rounded-md border border-[#272A34] bg-[#14161B] p-4 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#C4C9D4]">Want to double-check fitment for your vehicle?</span>
                <Link to="/fitment" className="text-[#EF4444] font-semibold hover:underline whitespace-nowrap">
                  Enter Reg Plate
                </Link>
              </div>
            )}

            <p className="text-base text-[#D1D5DF] leading-relaxed">{product.description}</p>

            {/* Stock, Delivery, Warranty */}
            <div className="space-y-2.5 text-sm py-4 border-y border-[#22252E]">
              <div className="flex items-center gap-2.5 text-[#4ADE80] font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{product.stockLabel}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#D1D5DF]">
                <Truck className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
                <span>{product.deliveryEstimate}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#D1D5DF]">
                <ShieldCheck className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
                <span>{product.warranty}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#D1D5DF]">
                <Wrench className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
                <span>
                  Optional in-house workshop fitting available —{' '}
                  <Link to="/services" className="text-[#EF4444] hover:underline">
                    book a bay
                  </Link>
                </span>
              </div>
            </div>

            {/* Qty + Add to Cart */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center border border-[#2E323D] rounded-md bg-[#17191E]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center text-[#F4F5F7] hover:text-[#EF4444] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center font-sku text-base font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(product.stockCount, q + 1))}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center text-[#F4F5F7] hover:text-[#EF4444] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, qty)}
                className="venom-cta flex-1 min-w-[200px] h-12 px-6 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Add to Basket — £{(product.price * qty).toFixed(2)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Toggle wishlist"
                className={`h-12 px-4 rounded-md border flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap cursor-pointer ${
                  saved
                    ? 'border-[#DC2626] text-[#EF4444] bg-[#1E1518]'
                    : 'border-[#2E323D] text-[#C4C9D4] bg-[#17191E] hover:border-[#DC2626]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-[#EF4444]' : ''}`} aria-hidden="true" />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Specs & Compatibility Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8">
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7] mb-5">Technical Specifications</h2>
          <dl className="divide-y divide-[#22252E] text-sm">
            {product.specs.map((spec) => (
              <div key={spec.label} className="py-3.5 flex items-center justify-between gap-4">
                <dt className="text-[#A1A7B4]">{spec.label}</dt>
                <dd className="text-[#F4F5F7] font-medium font-sku text-right">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8">
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7] mb-5">Verified Vehicle Applications</h2>
          <div className="divide-y divide-[#22252E] text-sm">
            {product.compatibility.map((c, idx) => (
              <div key={`${c.make}-${c.model}-${idx}`} className="py-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold text-[#F4F5F7]">
                    {c.make} {c.model}
                  </p>
                  <p className="text-[#A1A7B4]">{c.engine}</p>
                </div>
                <span className="font-sku text-[#E2E5EC]">{c.years}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7] mb-6">Related Parts in Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
