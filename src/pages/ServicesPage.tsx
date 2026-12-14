import { FormEvent, useState } from 'react';
import { Calendar, CheckCircle2, Gauge, Settings, ShieldCheck, Wrench } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/products';
import { bookWorkshopService, type WorkshopBookingPayload } from '../lib/api';

const WORKSHOP_PACKAGES = [
  {
    icon: Wrench,
    title: 'Brake Disc, Pad & Braided Line Fitment',
    price: '£115.00',
    duration: '1.5 Hours',
    detail: 'Includes hub face de-rusting, torque calibration, and Motul RBF 600 pressure bleed.',
  },
  {
    icon: Settings,
    title: 'Coilover Install & 4-Wheel Laser Alignment',
    price: '£295.00',
    duration: '3.5 Hours',
    detail: 'Full ride-height setup, corner-weight balance, and Hunter HawkEye camber/toe printout.',
  },
  {
    icon: Gauge,
    title: 'Dealer-Level OBD-II & Live Telemetry Diagnostics',
    price: '£65.00',
    duration: '45 Mins',
    detail: 'Full module fault sweep, boost leak smoke test, and injector/misfire logging.',
  },
  {
    icon: ShieldCheck,
    title: 'Major OEM Oil, Plugs & Filter Service',
    price: '£135.00 + Parts',
    duration: '2 Hours',
    detail: 'Digital main-dealer service history update for BMW, VAG, Mercedes, and Ford.',
  },
];

export function ServicesPage() {
  const [serviceType, setServiceType] = useState(WORKSHOP_PACKAGES[0].title);
  const [hubLocation, setHubLocation] = useState<WorkshopBookingPayload['hubLocation']>('Milton Keynes HQ');
  const [preferredDate, setPreferredDate] = useState('');
  const [regPlate, setRegPlate] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<{ bookingRef: string; message: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await bookWorkshopService({
        serviceType,
        hubLocation,
        preferredDate,
        regPlate,
        fullName,
        email,
        phone,
        notes,
      });
      setConfirmation(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit booking.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Hero Banner */}
      <section className="relative rounded-lg overflow-hidden border border-[#262933] bg-[#121418]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-center space-y-4">
            <p className="text-sm font-semibold text-[#EF4444]">Apex Motorsport Fitting Hubs</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight">
              Precision Fitting, Diagnostics &amp; Laser Alignment
            </h1>
            <p className="text-base text-[#C4C9D4] leading-relaxed">
              Every part we sell can be professionally installed in our Milton Keynes, Birmingham, or Manchester bays
              with full torque logs and warranty protection.
            </p>
          </div>
          <div className="lg:col-span-6 min-h-[260px]">
            <img
              src={GENERATED_IMAGES.heroWorkshop}
              alt="Apex Auto Parts workshop fitting bay"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {WORKSHOP_PACKAGES.map((pkg) => {
          const Icon = pkg.icon;
          return (
            <div key={pkg.title} className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#1A1D24] border border-[#2B2F3B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-bold text-[#F4F5F7]">{pkg.title}</h2>
                </div>
                <span className="font-sku font-bold text-lg text-[#EF4444] whitespace-nowrap">{pkg.price}</span>
              </div>
              <p className="text-sm text-[#A1A7B4] leading-relaxed">{pkg.detail}</p>
              <div className="flex items-center justify-between pt-2 text-sm text-[#D1D5DF]">
                <span>Bay Time: {pkg.duration}</span>
                <button
                  type="button"
                  onClick={() => {
                    setServiceType(pkg.title);
                    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-[#EF4444] font-semibold hover:underline cursor-pointer"
                >
                  Select Package
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Booking Form */}
      <section id="booking-form" className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8">
        <h2 className="font-display text-3xl font-bold text-[#F4F5F7] mb-6">Book a Workshop Bay</h2>

        {confirmation ? (
          <div className="bg-[#121B16] border border-[#22C55E]/40 rounded-lg p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-[#4ADE80] font-semibold">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>Booking Reference {confirmation.bookingRef}</span>
            </div>
            <p className="text-base text-white">{confirmation.message}</p>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="text-sm text-[#EF4444] font-semibold hover:underline cursor-pointer"
            >
              Book Another Appointment
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="srv-type" className="block text-sm text-[#C4C9D4] mb-1.5">
                Service Package *
              </label>
              <select
                id="srv-type"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              >
                {WORKSHOP_PACKAGES.map((p) => (
                  <option key={p.title} value={p.title}>
                    {p.title} ({p.price})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="srv-hub" className="block text-sm text-[#C4C9D4] mb-1.5">
                Workshop Hub *
              </label>
              <select
                id="srv-hub"
                value={hubLocation}
                onChange={(e) => setHubLocation(e.target.value as WorkshopBookingPayload['hubLocation'])}
                className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              >
                <option value="Milton Keynes HQ">Milton Keynes HQ (MK10 0BA)</option>
                <option value="Birmingham Hub">Birmingham Hub (B7 4AA)</option>
                <option value="Manchester North">Manchester North (M17 1AB)</option>
              </select>
            </div>

            <div>
              <label htmlFor="srv-reg" className="block text-sm text-[#C4C9D4] mb-1.5">
                Vehicle Registration Plate *
              </label>
              <input
                id="srv-reg"
                required
                value={regPlate}
                onChange={(e) => setRegPlate(e.target.value.toUpperCase())}
                placeholder="AB19 XYZ"
                className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-white"
              />
            </div>

            <div>
              <label htmlFor="srv-date" className="block text-sm text-[#C4C9D4] mb-1.5">
                Preferred Fitting Date *
              </label>
              <input
                id="srv-date"
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              />
            </div>

            <div>
              <label htmlFor="srv-name" className="block text-sm text-[#C4C9D4] mb-1.5">
                Full Name *
              </label>
              <input
                id="srv-name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Priya Patel"
                className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              />
            </div>

            <div>
              <label htmlFor="srv-phone" className="block text-sm text-[#C4C9D4] mb-1.5">
                UK Phone Number *
              </label>
              <input
                id="srv-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="07700 900456"
                className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku text-white"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="srv-email" className="block text-sm text-[#C4C9D4] mb-1.5">
                Email Address *
              </label>
              <input
                id="srv-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="driver@domain.co.uk"
                className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              />
            </div>

            <div className="md:col-span-2">
              <label htmlFor="srv-notes" className="block text-sm text-[#C4C9D4] mb-1.5">
                Parts Already Purchased or Geometry Notes
              </label>
              <textarea
                id="srv-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional: mention order reference or target camber/ride-height settings..."
                className="w-full p-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              />
            </div>

            {error && <p className="md:col-span-2 text-sm text-[#F87171]">{error}</p>}

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={busy}
                className="venom-cta px-6 py-3 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{busy ? 'Requesting Bay...' : 'Request Workshop Bay'}</span>
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
