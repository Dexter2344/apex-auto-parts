import { ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRANDS, PRODUCTS } from '../data/products';

export function BrandsPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      <div className="pb-6 border-b border-[#22252E]">
        <p className="text-sm font-medium text-[#EF4444]">Authorised UK Distribution</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
          OEM &amp; Motorsport Partner Brands
        </h1>
        <p className="text-base text-[#A1A7B4] mt-2 max-w-2xl">
          Every component in our Milton Keynes warehouse is sourced directly from Tier-1 manufacturers with full
          batch traceability and UK manufacturer warranties.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BRANDS.map((brand) => {
          const count = PRODUCTS.filter((p) => p.brand.toLowerCase() === brand.name.toLowerCase()).length;
          return (
            <article
              key={brand.id}
              className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-5 apex-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-4xl font-bold text-white">{brand.name}</h2>
                  <span className="font-sku text-sm text-[#A1A7B4]">
                    {brand.country} · Est. {brand.founded}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#EF4444]">{brand.specialty}</p>
                <p className="text-base text-[#C4C9D4] leading-relaxed">{brand.description}</p>
              </div>

              <div className="pt-4 border-t border-[#22252E] flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-[#4ADE80]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{brand.warrantyNote}</span>
                </div>
                <Link
                  to={`/shop?brand=${encodeURIComponent(brand.name)}`}
                  className="venom-cta px-4 py-2.5 rounded-md bg-[#DC2626] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Shop {brand.name} ({count})</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
