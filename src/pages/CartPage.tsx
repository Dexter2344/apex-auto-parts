import { FormEvent, useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const FREE_SHIPPING_THRESHOLD = 75;
const STANDARD_NEXT_DAY = 5.99;

export function CartPage() {
  const { cart, cartSubtotal, updateQty, removeFromCart, clearCart } = useStore();
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  const handlePromo = (e: FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'APEX10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Invalid code. Try APEX10 for 10% off your parts order.');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-lg bg-[#17191E] border border-[#262933] flex items-center justify-center">
          <ShoppingBag className="w-7 h-7 text-[#EF4444]" aria-hidden="true" />
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7]">Your Basket is Empty</h1>
        <p className="text-base text-[#A1A7B4] max-w-md mx-auto">
          Browse our genuine OEM and performance catalogue or enter your UK registration plate to match parts.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/shop"
            className="venom-cta px-6 py-3 rounded-md bg-[#DC2626] text-white text-sm font-semibold whitespace-nowrap"
          >
            Browse Parts Catalogue
          </Link>
          <Link
            to="/fitment"
            className="px-6 py-3 rounded-md bg-[#17191E] border border-[#2C303D] text-[#F4F5F7] text-sm font-semibold hover:border-[#DC2626] whitespace-nowrap"
          >
            Check Reg-Plate Fitment
          </Link>
        </div>
      </div>
    );
  }

  const discount = promoApplied ? cartSubtotal * 0.1 : 0;
  const discountedSubtotal = cartSubtotal - discount;
  const shipping = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_NEXT_DAY;
  const total = discountedSubtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);
  const progressPct = Math.min(100, (discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#22252E]">
        <div>
          <p className="text-sm font-medium text-[#EF4444]">Order by 4pm for Tomorrow</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">Your Parts Basket</h1>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-[#A1A7B4] hover:text-[#EF4444] transition-colors cursor-pointer"
        >
          Clear Basket
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-4">
          {/* Free Delivery Progress */}
          <div className="bg-[#121418] border border-[#262933] rounded-lg p-5">
            <div className="flex items-center gap-2.5 text-sm mb-3">
              <Truck className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
              {remainingForFree === 0 ? (
                <span className="text-[#4ADE80] font-medium">
                  Unlocked: Free DPD Next-Day Insured UK Delivery
                </span>
              ) : (
                <span className="text-[#E2E5EC]">
                  Add <strong className="font-sku text-white">£{remainingForFree.toFixed(2)}</strong> more for Free
                  Next-Day UK Delivery
                </span>
              )}
            </div>
            <div className="w-full h-2 rounded-full bg-[#1E212A] overflow-hidden">
              <div
                className="h-full bg-[#DC2626] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Item Rows */}
          <div className="divide-y divide-[#22252E] bg-[#121418] border border-[#262933] rounded-lg">
            {cart.map((item) => (
              <div
                key={item.productId}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Link
                    to={`/product/${item.productId}`}
                    className="w-24 h-20 rounded-md overflow-hidden bg-[#17191E] border border-[#262933] shrink-0"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-sm text-[#A1A7B4]">
                      <span>{item.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sku">{item.sku}</span>
                    </div>
                    <Link
                      to={`/product/${item.productId}`}
                      className="text-base font-semibold text-[#F4F5F7] hover:text-[#EF4444] block truncate"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm font-sku text-[#A1A7B4] tabular-slashed">
                      Unit: £{item.price.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0">
                  <div className="inline-flex items-center border border-[#2E323D] rounded-md bg-[#17191E]">
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.qty - 1)}
                      aria-label={`Decrease quantity for ${item.name}`}
                      className="w-10 h-10 flex items-center justify-center text-[#F4F5F7] hover:text-[#EF4444] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-sku text-sm font-semibold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.qty + 1)}
                      aria-label={`Increase quantity for ${item.name}`}
                      className="w-10 h-10 flex items-center justify-center text-[#F4F5F7] hover:text-[#EF4444] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="w-24 text-right font-sku font-bold text-base text-white tabular-slashed">
                    £{(item.price * item.qty).toFixed(2)}
                  </span>

                  <button
                    type="button"
                    onClick={() => removeFromCart(item.productId)}
                    aria-label={`Remove ${item.name}`}
                    className="p-2 text-[#8E95A3] hover:text-[#EF4444] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Column */}
        <aside className="lg:col-span-4 bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-5 sticky top-24">
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">Order Summary</h2>

          <form onSubmit={handlePromo} className="space-y-2">
            <label htmlFor="promo-code" className="block text-sm text-[#A1A7B4]">
              Promo Code (try <span className="font-sku text-[#F4F5F7]">APEX10</span>)
            </label>
            <div className="flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="APEX10"
                className="flex-1 h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-[#F4F5F7]"
              />
              <button
                type="submit"
                className="px-4 h-11 rounded-md bg-[#1E212A] border border-[#323644] hover:border-[#DC2626] text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
              >
                Apply
              </button>
            </div>
            {promoApplied && <p className="text-sm text-[#4ADE80]">10% discount applied (APEX10)</p>}
            {promoError && <p className="text-sm text-[#F87171]">{promoError}</p>}
          </form>

          <dl className="space-y-3 pt-4 border-t border-[#22252E] text-sm">
            <div className="flex justify-between">
              <dt className="text-[#A1A7B4]">Parts Subtotal (incl. VAT)</dt>
              <dd className="font-sku text-[#F4F5F7] tabular-slashed">£{cartSubtotal.toFixed(2)}</dd>
            </div>
            {promoApplied && (
              <div className="flex justify-between text-[#4ADE80]">
                <dt>Promo Discount (10%)</dt>
                <dd className="font-sku tabular-slashed">-£{discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#A1A7B4]">DPD Next-Day Delivery</dt>
              <dd className="font-sku text-[#F4F5F7] tabular-slashed">
                {shipping === 0 ? 'FREE' : `£${shipping.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#22252E] text-base font-bold text-white">
              <dt>Total</dt>
              <dd className="font-sku text-xl tabular-slashed">£{total.toFixed(2)}</dd>
            </div>
          </dl>

          <Link
            to={`/checkout${promoApplied ? '?promo=APEX10' : ''}`}
            className="venom-cta w-full h-12 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link to="/shop" className="block text-center text-sm text-[#A1A7B4] hover:text-white">
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
