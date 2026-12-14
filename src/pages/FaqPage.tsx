import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ_ITEMS = [
  {
    category: 'Delivery',
    q: 'How late can I order for Next-Day UK delivery?',
    a: 'Place your order before 4:00pm Monday to Friday for same-day picking in Milton Keynes and DPD Next-Day tracked delivery across mainland UK. Orders over £75 qualify for free next-day shipping.',
  },
  {
    category: 'Fitment',
    q: 'What if the reg-plate checker lists two brake disc sizes for my car?',
    a: 'Some German manufacturers (such as BMW M Sport and VW Golf GTI Performance Pack) fitted optional larger calipers mid-production. Enter your VIN in the Contact Technical Desk form or call 0800 048 9210 and our technicians will verify the exact PR/option code free of charge.',
  },
  {
    category: 'Warranty',
    q: 'Are all parts genuine OEM or authorised performance brands?',
    a: 'Yes. We are an authorised UK stockist for Brembo, Bosch, NGK, Bilstein, Yuasa, K&N, Akrapovic, and Michelin. Every item carries a minimum 2-year UK manufacturer warranty (5 years on Yuasa AGM and Eibach Pro-Kit springs).',
  },
  {
    category: 'Returns',
    q: 'How do 30-day returns work if a part is not needed?',
    a: 'Unused parts in their original undamaged manufacturer packaging can be returned within 30 days for a full refund or free exchange. If our reg-plate checker matched an incorrect part, we cover return courier collection 100%.',
  },
  {
    category: 'Workshop',
    q: 'Can you fit parts I buy from Apex Auto Parts?',
    a: 'Yes. Book a fitting bay at our Milton Keynes HQ, Birmingham, or Manchester partner hubs via our Services page. Parts can be held directly in the workshop bay for your appointment date.',
  },
  {
    category: 'Trade',
    q: 'Do you offer Trade Accounts for UK independent garages?',
    a: 'Independent workshops and motorsport preparers receive tiered trade pricing, priority morning courier cutoffs, and monthly VAT invoicing. Sign up on the Account page or contact our trade desk.',
  },
];

export function FaqPage() {
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const filtered = FAQ_ITEMS.filter(
    (item) =>
      item.q.toLowerCase().includes(search.toLowerCase()) ||
      item.a.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="pb-6 border-b border-[#22252E]">
        <p className="text-sm font-medium text-[#EF4444]">Help &amp; Dispatch Information</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="relative">
        <label htmlFor="faq-search" className="sr-only">
          Search frequently asked questions
        </label>
        <input
          id="faq-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search delivery, fitment, warranty, returns..."
          className="w-full h-12 pl-4 pr-11 rounded-md bg-[#121418] border border-[#2A2D38] text-sm text-white placeholder:text-[#7E8492]"
        />
        <Search className="w-4 h-4 text-[#8E95A3] absolute right-4 top-4" aria-hidden="true" />
      </div>

      <div className="divide-y divide-[#22252E] bg-[#121418] border border-[#262933] rounded-lg">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="p-5 sm:p-6">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div>
                  <span className="text-sm font-medium text-[#EF4444] block mb-1">{item.category}</span>
                  <span className="text-base sm:text-lg font-semibold text-[#F4F5F7]">{item.q}</span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#A1A7B4] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180 text-[#EF4444]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {isOpen && <p className="mt-4 text-sm sm:text-base text-[#C4C9D4] leading-relaxed">{item.a}</p>}
            </div>
          );
        })}
      </div>

      <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-base text-[#E2E5EC]">Still need help checking a part number or courier slot?</p>
        <Link
          to="/contact"
          className="venom-cta px-5 py-2.5 rounded-md bg-[#DC2626] text-white text-sm font-semibold whitespace-nowrap shrink-0"
        >
          Ask Technical Desk
        </Link>
      </div>
    </div>
  );
}
