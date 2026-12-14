import { FormEvent, useState } from 'react';
import { Menu, Phone, Search, ShoppingBag, User, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';

const PRIMARY_NAV = [
  { label: 'Shop', to: '/shop' },
  { label: 'Fitment', to: '/fitment' },
  { label: 'Brands', to: '/brands' },
  { label: 'Services', to: '/services' },
  { label: 'Track Order', to: '/track-order' },
];

const MOBILE_EXTRA_NAV = [
  { label: 'About Apex', to: '/about' },
  { label: 'Contact Support', to: '/contact' },
  { label: 'Help & FAQ', to: '/faq' },
  { label: 'My Account', to: '/account' },
  { label: 'Basket', to: '/cart' },
];

export function Header() {
  const { cartCount } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0C0E]/95 backdrop-blur-md border-b border-[#22252E]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#F4F5F7] whitespace-nowrap shrink-0 flex items-center gap-2.5"
        >
          <span className="inline-block w-2.5 h-6 bg-[#DC2626] rounded-[2px]" aria-hidden="true" />
          <span>APEX AUTO PARTS</span>
        </Link>

        {/* Zone 2: Nav Links + Part-Number Search (Desktop) */}
        <div className="hidden lg:flex items-center gap-6 flex-1 justify-center min-w-0">
          <nav aria-label="Primary" className="flex items-center gap-6">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium whitespace-nowrap shrink-0 transition-colors py-1 border-b-2 ${
                    isActive
                      ? 'text-white border-[#DC2626]'
                      : 'text-[#B5BBC7] border-transparent hover:text-white hover:border-[#DC2626]/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <form onSubmit={handleSearch} className="relative flex-1 max-w-xs">
            <label htmlFor="header-search" className="sr-only">
              Search by part name or SKU
            </label>
            <input
              id="header-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search part or SKU (e.g. BRM-P06088)"
              className="w-full h-10 pl-3.5 pr-10 rounded-md bg-[#16181D] border border-[#2A2D38] text-sm text-[#F4F5F7] placeholder:text-[#7E8492] focus:border-[#DC2626] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search catalogue"
              className="absolute right-0 top-0 h-10 w-10 flex items-center justify-center text-[#A1A7B4] hover:text-white cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Zone 3: Support Phone, Account, Cart Action, Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="tel:08000489210"
            className="hidden xl:inline-flex items-center gap-2 text-sm font-sku text-[#C4C9D4] hover:text-white whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
            <span>0800 048 9210</span>
          </a>

          <Link
            to="/account"
            aria-label="Account and saved garage"
            className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#272A34] bg-[#14161B] text-[#C4C9D4] hover:text-white hover:border-[#DC2626] transition-colors shrink-0"
          >
            <User className="w-4 h-4" aria-hidden="true" />
          </Link>

          <Link
            to="/cart"
            className="venom-cta px-4 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span>Basket</span>
            <span className="font-sku tabular-slashed">({cartCount})</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden w-11 h-11 rounded-md border border-[#272A34] bg-[#14161B] text-[#F4F5F7] flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#22252E] bg-[#111317] px-4 py-5 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <label htmlFor="mobile-search" className="sr-only">
              Search by part name or SKU
            </label>
            <input
              id="mobile-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search part, brand or SKU..."
              className="w-full h-11 pl-4 pr-11 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7] placeholder:text-[#7E8492]"
            />
            <button
              type="submit"
              aria-label="Search parts"
              className="absolute right-0 top-0 h-11 w-11 flex items-center justify-center text-[#EF4444]"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>

          <nav aria-label="Mobile Navigation" className="grid grid-cols-2 gap-2">
            {[...PRIMARY_NAV, ...MOBILE_EXTRA_NAV].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="px-3.5 py-2.5 rounded-md bg-[#17191E] border border-[#262933] text-sm font-medium text-[#E2E5EC] hover:border-[#DC2626] whitespace-nowrap truncate"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pt-2 border-t border-[#22252E] flex items-center justify-between text-sm text-[#A1A7B4]">
            <span>UK Tech Desk</span>
            <a href="tel:08000489210" className="font-sku text-[#F4F5F7] font-semibold">
              0800 048 9210
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
