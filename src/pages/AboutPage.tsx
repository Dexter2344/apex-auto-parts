import { ArrowRight, Award, MapPin, ShieldCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GENERATED_IMAGES } from '../data/products';

export function AboutPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-10 border-b border-[#22252E]">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-sm font-semibold text-[#EF4444]">Milton Keynes, United Kingdom</p>
          <h1 className="font-display text-4xl sm:text-6xl font-bold text-[#F4F5F7] leading-tight">
            Built for UK Enthusiasts &amp; Independent Garages
          </h1>
          <p className="text-base text-[#C4C9D4] leading-relaxed">
            Founded in Milton Keynes in 2016, Apex Auto Parts bridges the gap between main-dealer OEM pricing and
            questionable budget factors. We stock 100% genuine Brembo, Bosch, NGK, Bilstein, Yuasa, K&amp;N, Akrapovic,
            and Michelin hardware under one roof.
          </p>
          <p className="text-base text-[#A1A7B4] leading-relaxed">
            Every order placed before 4:00pm Monday to Friday is barcode-verified against your registration plate and
            dispatched via DPD Next-Day priority from our 42,000 sq ft Buckinghamshire facility.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="venom-cta px-6 py-3 rounded-md bg-[#DC2626] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Shop Genuine Parts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="px-6 py-3 rounded-md bg-[#17191E] border border-[#2C303D] text-white text-sm font-semibold hover:border-[#DC2626] whitespace-nowrap"
            >
              Explore Our Workshops
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-lg overflow-hidden border border-[#262933] aspect-[16/10] bg-[#14161B]">
          <img
            src={GENERATED_IMAGES.heroWorkshop}
            alt="Apex Auto Parts Milton Keynes engineering bay"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: MapPin, stat: '42,000 sq ft', label: 'Milton Keynes Distribution Hub' },
          { icon: ShieldCheck, stat: '99.4%', label: 'First-Time Reg-Plate Fitment Rate' },
          { icon: Truck, stat: '4:00pm', label: 'Same-Day DPD Dispatch Cutoff' },
          { icon: Award, stat: '2–5 Years', label: 'Direct UK Manufacturer Warranty' },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-2">
              <Icon className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
              <p className="font-display text-4xl font-bold text-white font-sku">{item.stat}</p>
              <p className="text-sm text-[#A1A7B4]">{item.label}</p>
            </div>
          );
        })}
      </section>

      <section className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#F4F5F7]">Design &amp; Brand Architecture</h2>
          <p className="text-sm text-[#A1A7B4] mt-1">
            Digital storefront and interactive hardware experience — Concept by Dexter Digitals.
          </p>
        </div>
        <Link to="/contact" className="text-sm font-semibold text-[#EF4444] hover:underline whitespace-nowrap">
          Contact Our Team
        </Link>
      </section>
    </div>
  );
}
