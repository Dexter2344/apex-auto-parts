import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, PackageCheck, Search, Truck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { trackOrder, type TrackOrderResponse } from '../lib/api';

export function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const { orders } = useStore();

  const [orderId, setOrderId] = useState(searchParams.get('orderId') || orders[0]?.orderId || 'APX-2026-8419');
  const [postcode, setPostcode] = useState(
    searchParams.get('postcode') || orders[0]?.payload.customer.postcode || 'MK10 0BA',
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [tracking, setTracking] = useState<TrackOrderResponse | null>(null);

  const runLookup = async (id: string, pc: string) => {
    setError('');
    setBusy(true);
    try {
      const res = await trackOrder(id, pc);
      setTracking(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to locate order.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const paramId = searchParams.get('orderId');
    if (paramId) {
      runLookup(paramId, searchParams.get('postcode') || '');
    }
  }, [searchParams]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runLookup(orderId, postcode);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="pb-6 border-b border-[#22252E]">
        <p className="text-sm font-medium text-[#EF4444]">DPD UK Live Parcel Status</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">Track Your Order</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
      >
        <div className="sm:col-span-5">
          <label htmlFor="trk-id" className="block text-sm text-[#C4C9D4] mb-1.5">
            Order Reference
          </label>
          <input
            id="trk-id"
            required
            value={orderId}
            onChange={(e) => setOrderId(e.target.value.toUpperCase())}
            placeholder="APX-2026-8419"
            className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-white"
          />
        </div>
        <div className="sm:col-span-4">
          <label htmlFor="trk-postcode" className="block text-sm text-[#C4C9D4] mb-1.5">
            Delivery Postcode
          </label>
          <input
            id="trk-postcode"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value.toUpperCase())}
            placeholder="MK10 0BA"
            className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-white"
          />
        </div>
        <div className="sm:col-span-3">
          <button
            type="submit"
            disabled={busy}
            className="venom-cta w-full h-11 px-5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{busy ? 'Checking...' : 'Track Parcel'}</span>
          </button>
        </div>
        {error && <p className="sm:col-span-12 text-sm text-[#F87171]">{error}</p>}
      </form>

      {tracking && (
        <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 space-y-6 apex-shadow">
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#22252E]">
            <div>
              <div className="flex items-center gap-2 text-sm text-[#4ADE80] font-semibold">
                <Truck className="w-4 h-4" aria-hidden="true" />
                <span>{tracking.status}</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-white mt-1">
                Order <span className="font-sku">{tracking.orderId}</span>
              </h2>
              <p className="text-sm text-[#A1A7B4] mt-1">{tracking.itemsSummary}</p>
            </div>

            <div className="text-sm sm:text-right">
              <p className="text-[#A1A7B4]">DPD Consignment</p>
              <p className="font-sku font-semibold text-white">{tracking.courierRef}</p>
              <p className="text-[#4ADE80] mt-1">{tracking.estimatedWindow}</p>
            </div>
          </div>

          <ol className="space-y-5">
            {tracking.events.map((ev, i) => (
              <li key={ev.title} className="flex items-start gap-4">
                <div
                  className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 mt-0.5 border ${
                    i === 0
                      ? 'bg-[#DC2626] border-[#EF4444] text-white'
                      : 'bg-[#17191E] border-[#2C303D] text-[#4ADE80]'
                  }`}
                >
                  {i === 0 ? <PackageCheck className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div className="space-y-0.5">
                  <p className="text-base font-semibold text-[#F4F5F7]">{ev.title}</p>
                  <p className="text-sm text-[#A1A7B4]">
                    <span className="font-sku text-[#D1D5DF]">{ev.timestamp}</span> · {ev.location}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
