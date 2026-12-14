import { FormEvent, useState } from 'react';
import { CheckCircle2, Lock, ShieldCheck, Truck } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { createOrder, type CreateOrderPayload, type OrderConfirmation } from '../lib/api';

export function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, activeVehicle, account, addOrderRecord } = useStore();
  const [searchParams] = useSearchParams();
  const hasPromo = searchParams.get('promo') === 'APEX10';

  const [fullName, setFullName] = useState(account?.fullName || '');
  const [email, setEmail] = useState(account?.email || '');
  const [phone, setPhone] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('');
  const [postcode, setPostcode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<CreateOrderPayload['deliveryMethod']>('dpd-next-day');
  const [paymentMethod, setPaymentMethod] = useState<CreateOrderPayload['paymentMethod']>('card');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const discount = hasPromo ? cartSubtotal * 0.1 : 0;
  const discounted = cartSubtotal - discount;
  const shippingCost =
    deliveryMethod === 'workshop-collect'
      ? 0
      : deliveryMethod === 'dpd-saturday'
      ? 11.99
      : discounted >= 75
      ? 0
      : 5.99;
  const total = discounted + shippingCost;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || !email.includes('@') || phone.trim().length < 8 || !addressLine1.trim() || !postcode.trim()) {
      setErrorMsg('Please complete all required UK delivery and contact fields.');
      return;
    }

    setSubmitting(true);
    try {
      const payload: CreateOrderPayload = {
        customer: {
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          addressLine1: addressLine1.trim(),
          city: city.trim() || 'Milton Keynes',
          postcode: postcode.trim().toUpperCase(),
        },
        deliveryMethod,
        paymentMethod,
        promoCode: hasPromo ? 'APEX10' : undefined,
        vehicleReg: activeVehicle?.regPlate,
        items: cart.map((c) => ({
          productId: c.productId,
          sku: c.sku,
          name: c.name,
          price: c.price,
          qty: c.qty,
        })),
        subtotal: cartSubtotal,
        shipping: shippingCost,
        discount,
        total,
      };
      const result = await createOrder(payload);
      addOrderRecord(result);
      clearCart();
      setConfirmation(result);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to place order.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#121418] border border-[#262933] rounded-lg p-8 sm:p-10 apex-shadow space-y-6">
          <div className="flex items-center gap-3 text-[#4ADE80]">
            <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
            <span className="text-base font-semibold">{confirmation.status}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7]">
            Order <span className="font-sku text-[#EF4444]">{confirmation.orderId}</span> Confirmed
          </h1>

          <p className="text-base text-[#C4C9D4] leading-relaxed">
            Receipt dispatched to <strong className="text-white">{confirmation.payload.customer.email}</strong>.{' '}
            {confirmation.estimatedDelivery}.
          </p>

          <div className="border-y border-[#22252E] py-5 space-y-3 text-sm">
            {confirmation.payload.items.map((item) => (
              <div key={item.productId} className="flex justify-between gap-4">
                <span className="text-[#E2E5EC]">
                  {item.qty}× {item.name} (<span className="font-sku text-[#A1A7B4]">{item.sku}</span>)
                </span>
                <span className="font-sku font-semibold text-white tabular-slashed">
                  £{(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[#22252E] flex justify-between text-base font-bold text-white">
              <span>Total Paid (incl. VAT)</span>
              <span className="font-sku tabular-slashed">£{confirmation.payload.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to={`/track-order?orderId=${encodeURIComponent(confirmation.orderId)}&postcode=${encodeURIComponent(
                confirmation.payload.customer.postcode,
              )}`}
              className="venom-cta px-6 py-3 rounded-md bg-[#DC2626] text-white text-sm font-semibold whitespace-nowrap"
            >
              Track This Order
            </Link>
            <Link
              to="/shop"
              className="px-6 py-3 rounded-md bg-[#17191E] border border-[#2C303D] text-white text-sm font-semibold hover:border-[#DC2626] whitespace-nowrap"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-4xl font-bold text-[#F4F5F7]">No Items to Check Out</h1>
        <p className="text-base text-[#A1A7B4]">Add genuine or performance parts to your basket first.</p>
        <Link
          to="/shop"
          className="venom-cta inline-flex px-6 py-3 rounded-md bg-[#DC2626] text-white text-sm font-semibold"
        >
          Browse Catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-6 border-b border-[#22252E]">
        <p className="text-sm font-medium text-[#EF4444]">Encrypted UK Checkout</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
          Delivery &amp; Payment Details
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Customer Details */}
          <section className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F4F5F7]">1. Contact &amp; UK Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="chk-name" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Callum Henderson"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>
              <div>
                <label htmlFor="chk-email" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="chk-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="callum@example.co.uk"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>
              <div>
                <label htmlFor="chk-phone" className="block text-sm text-[#C4C9D4] mb-1.5">
                  UK Mobile (for DPD 1-hr slot) *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07700 900123"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku text-white"
                />
              </div>
              <div>
                <label htmlFor="chk-postcode" className="block text-sm text-[#C4C9D4] mb-1.5">
                  UK Postcode *
                </label>
                <input
                  id="chk-postcode"
                  required
                  value={postcode}
                  onChange={(e) => setPostcode(e.target.value.toUpperCase())}
                  placeholder="GU1 4AA"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="chk-addr" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Street Address *
                </label>
                <input
                  id="chk-addr"
                  required
                  value={addressLine1}
                  onChange={(e) => setAddressLine1(e.target.value)}
                  placeholder="14 Silverstone Close"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="chk-city" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Town / City *
                </label>
                <input
                  id="chk-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Guildford"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>
            </div>
          </section>

          {/* Delivery Method */}
          <section className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F4F5F7]">2. Courier Dispatch</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'dpd-next-day',
                  title: 'DPD Next-Day Tracked',
                  desc: discounted >= 75 ? 'Free (Orders £75+)' : '£5.99 · Order by 4pm',
                },
                {
                  id: 'dpd-saturday',
                  title: 'DPD Saturday AM',
                  desc: '£11.99 · Before 12:00',
                },
                {
                  id: 'workshop-collect',
                  title: 'Milton Keynes Collect',
                  desc: 'Free · Ready in 2 hrs',
                },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`p-4 rounded-md border cursor-pointer transition-colors ${
                    deliveryMethod === opt.id
                      ? 'border-[#DC2626] bg-[#1C1619]'
                      : 'border-[#2A2D38] bg-[#17191E] hover:border-[#3A3F4E]'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    value={opt.id}
                    checked={deliveryMethod === opt.id}
                    onChange={() => setDeliveryMethod(opt.id as CreateOrderPayload['deliveryMethod'])}
                    className="sr-only"
                  />
                  <p className="text-sm font-semibold text-white">{opt.title}</p>
                  <p className="text-sm text-[#A1A7B4] mt-1">{opt.desc}</p>
                </label>
              ))}
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#F4F5F7]">3. Payment Method</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'card', title: 'Debit / Credit Card', desc: 'Visa, Mastercard, Amex' },
                { id: 'apple-pay', title: 'Apple Pay Express', desc: 'Instant biometric pay' },
                { id: 'klarna', title: 'Klarna Pay in 3', desc: '0% interest over 60 days' },
              ].map((pm) => (
                <label
                  key={pm.id}
                  className={`p-4 rounded-md border cursor-pointer transition-colors ${
                    paymentMethod === pm.id
                      ? 'border-[#DC2626] bg-[#1C1619]'
                      : 'border-[#2A2D38] bg-[#17191E] hover:border-[#3A3F4E]'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={pm.id}
                    checked={paymentMethod === pm.id}
                    onChange={() => setPaymentMethod(pm.id as CreateOrderPayload['paymentMethod'])}
                    className="sr-only"
                  />
                  <p className="text-sm font-semibold text-white">{pm.title}</p>
                  <p className="text-sm text-[#A1A7B4] mt-1">{pm.desc}</p>
                </label>
              ))}
            </div>
            <p className="text-sm text-[#A1A7B4] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
              <span>Demo checkout wired to src/lib/api.ts createOrder() — no real card details collected.</span>
            </p>
          </section>
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-4 bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-5 sticky top-24">
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">Summary</h2>
          <div className="divide-y divide-[#22252E] text-sm max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div key={item.productId} className="py-3 flex justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[#F4F5F7] font-medium truncate">
                    {item.qty}× {item.name}
                  </p>
                  <p className="font-sku text-[#8E95A3]">{item.sku}</p>
                </div>
                <span className="font-sku font-semibold text-white tabular-slashed shrink-0">
                  £{(item.price * item.qty).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <dl className="space-y-2.5 pt-4 border-t border-[#22252E] text-sm">
            <div className="flex justify-between">
              <dt className="text-[#A1A7B4]">Subtotal</dt>
              <dd className="font-sku text-white tabular-slashed">£{cartSubtotal.toFixed(2)}</dd>
            </div>
            {hasPromo && (
              <div className="flex justify-between text-[#4ADE80]">
                <dt>Code APEX10 (10%)</dt>
                <dd className="font-sku tabular-slashed">-£{discount.toFixed(2)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#A1A7B4]">Delivery</dt>
              <dd className="font-sku text-white tabular-slashed">
                {shippingCost === 0 ? 'FREE' : `£${shippingCost.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#22252E] text-base font-bold text-white">
              <dt>Total (incl. 20% VAT)</dt>
              <dd className="font-sku text-xl tabular-slashed">£{total.toFixed(2)}</dd>
            </div>
          </dl>

          {errorMsg && <p className="text-sm text-[#F87171]">{errorMsg}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="venom-cta w-full h-12 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>{submitting ? 'Confirming Order...' : `Place Order — £${total.toFixed(2)}`}</span>
          </button>

          <div className="flex items-center gap-2 text-sm text-[#A1A7B4]">
            <Truck className="w-4 h-4 text-[#EF4444] shrink-0" aria-hidden="true" />
            <span>Guaranteed 100% fitment or free 30-day UK return</span>
          </div>
        </aside>
      </form>
    </div>
  );
}
