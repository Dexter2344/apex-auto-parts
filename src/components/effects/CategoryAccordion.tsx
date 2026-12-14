import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES, PRODUCTS } from '../../data/products';

export function CategoryAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section aria-labelledby="categories-heading" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-medium text-[#EF4444]">Shop by Department</p>
          <h2 id="categories-heading" className="font-display text-3xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
            8 Core Performance &amp; OEM Categories
          </h2>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F5F7] hover:text-[#EF4444] transition-colors whitespace-nowrap shrink-0"
        >
          <span>View All {PRODUCTS.length} Parts</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Desktop Image Accordion */}
      <div className="hidden lg:flex gap-3 h-[430px]">
        {CATEGORIES.map((cat, idx) => {
          const active = idx === activeIndex;
          return (
            <div
              key={cat.id}
              onMouseEnter={() => setActiveIndex(idx)}
              onFocus={() => setActiveIndex(idx)}
              className={`relative rounded-lg overflow-hidden border transition-[flex-grow,border-color] duration-300 ease-out cursor-pointer ${
                active ? 'flex-[3.4] border-[#DC2626]' : 'flex-1 border-[#262933] hover:border-[#3A3F4E]'
              } bg-[#14161B]`}
            >
              <img
                src={cat.image}
                alt={cat.imageAlt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
                style={{ transform: active ? 'scale(1.03)' : 'scale(1)' }}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-300 ${
                  active
                    ? 'bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/55 to-transparent opacity-95'
                    : 'bg-[#0B0C0E]/75 opacity-95'
                }`}
              />

              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={active}
                className="relative z-10 w-full h-full p-5 flex flex-col justify-end text-left cursor-pointer"
              >
                {active ? (
                  <div className="space-y-3 max-w-md">
                    <div className="flex items-center gap-2 text-sm text-[#D1D5DF]">
                      <span className="font-sku tabular-slashed">{cat.partCount} SKUs</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-sku tabular-slashed">From £{cat.startingPrice.toFixed(2)}</span>
                    </div>
                    <h3 className="font-display text-4xl font-bold text-white">{cat.name}</h3>
                    <p className="text-sm text-[#D1D5DF] leading-relaxed">{cat.tagline}</p>
                    <div className="pt-1">
                      <Link
                        to={`/shop?category=${cat.id}`}
                        className="venom-cta inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold whitespace-nowrap"
                      >
                        <span>Shop {cat.name}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-start justify-between h-full py-2">
                    <span className="font-sku text-sm text-[#A1A7B4]">0{idx + 1}</span>
                    <span className="font-display text-2xl font-bold text-[#F4F5F7] whitespace-nowrap">
                      {cat.name}
                    </span>
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Mobile & Tablet Clean Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            to={`/shop?category=${cat.id}`}
            className="group relative rounded-lg overflow-hidden border border-[#262933] bg-[#14161B] aspect-[16/10] flex items-end p-5"
          >
            <img
              src={cat.image}
              alt={cat.imageAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/65 to-transparent"
            />
            <div className="relative z-10 w-full flex items-end justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">{cat.name}</h3>
                <p className="text-sm text-[#C4C9D4] mt-0.5 font-sku tabular-slashed">
                  {cat.partCount} parts · From £{cat.startingPrice.toFixed(2)}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#EF4444] shrink-0" aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
