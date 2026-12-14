import { useEffect, useMemo, useState } from 'react';
import { Car, Filter, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { BRANDS, CATEGORIES, PRODUCTS, VEHICLE_MAKES, type CategoryId } from '../data/products';
import { productMatchesVehicle } from '../lib/api';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function ShopPage() {
  const { activeVehicle, setActiveVehicle } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  const [selectedBrand, setSelectedBrand] = useState<string>(searchParams.get('brand') || 'all');
  const [selectedMake, setSelectedMake] = useState<string>('all');
  const [selectedModel, setSelectedModel] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(3000);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [useActiveFitment, setUseActiveFitment] = useState<boolean>(Boolean(activeVehicle));
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params into filter controls when navigating from header/footer links
  useEffect(() => {
    const urlCat = searchParams.get('category') || 'all';
    const urlBrand = searchParams.get('brand') || 'all';
    const urlQ = searchParams.get('q') || '';
    setSelectedCategory(urlCat);
    setSelectedBrand(urlBrand);
    setQuery(urlQ);
  }, [searchParams]);

  useEffect(() => {
    if (activeVehicle) {
      setUseActiveFitment(true);
    }
  }, [activeVehicle]);

  const availableModels = selectedMake !== 'all' ? VEHICLE_MAKES[selectedMake]?.models || [] : [];

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== (selectedCategory as CategoryId)) return false;
      if (selectedBrand !== 'all' && p.brand.toLowerCase() !== selectedBrand.toLowerCase()) return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && p.stockCount <= 0) return false;

      if (useActiveFitment && activeVehicle) {
        if (!productMatchesVehicle(p, activeVehicle.make, activeVehicle.model, activeVehicle.year)) {
          return false;
        }
      } else if (selectedMake !== 'all') {
        const yr = selectedYear !== 'all' ? Number(selectedYear) : undefined;
        const mdl = selectedModel !== 'all' ? selectedModel : undefined;
        if (!productMatchesVehicle(p, selectedMake, mdl, yr)) return false;
      }

      if (q) {
        const hay = `${p.name} ${p.sku} ${p.oemRef} ${p.brand} ${p.shortDescription} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    else {
      sorted.sort((a, b) => Number(Boolean(b.bestSeller)) - Number(Boolean(a.bestSeller)));
    }
    return sorted;
  }, [
    query,
    selectedCategory,
    selectedBrand,
    selectedMake,
    selectedModel,
    selectedYear,
    maxPrice,
    inStockOnly,
    useActiveFitment,
    activeVehicle,
    sortBy,
  ]);

  const resetAllFilters = () => {
    setQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    setSelectedMake('all');
    setSelectedModel('all');
    setSelectedYear('all');
    setMaxPrice(3000);
    setInStockOnly(false);
    setUseActiveFitment(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const FiltersBody = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#F4F5F7] flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
          <span>Filter Parts</span>
        </h2>
        <button
          type="button"
          onClick={resetAllFilters}
          className="text-sm text-[#EF4444] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Keyword / SKU */}
      <div>
        <label htmlFor="shop-filter-search" className="block text-sm font-medium text-[#C4C9D4] mb-2">
          Keyword or SKU
        </label>
        <div className="relative">
          <input
            id="shop-filter-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Brembo, BRM-P06088..."
            className="w-full h-11 pl-3.5 pr-9 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7] placeholder:text-[#7E8492]"
          />
          <Search className="w-4 h-4 text-[#8E95A3] absolute right-3 top-3.5" aria-hidden="true" />
        </div>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="shop-filter-category" className="block text-sm font-medium text-[#C4C9D4] mb-2">
          Category
        </label>
        <select
          id="shop-filter-category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7]"
        >
          <option value="all">All Categories ({PRODUCTS.length})</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.partCount})
            </option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <label htmlFor="shop-filter-brand" className="block text-sm font-medium text-[#C4C9D4] mb-2">
          Manufacturer Brand
        </label>
        <select
          id="shop-filter-brand"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
          className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7]"
        >
          <option value="all">All Brands</option>
          {BRANDS.map((b) => (
            <option key={b.id} value={b.name}>
              {b.name}
            </option>
          ))}
        </select>
      </div>

      {/* Vehicle Make / Model / Year */}
      <div className="space-y-3 pt-3 border-t border-[#232630]">
        <p className="text-sm font-medium text-[#F4F5F7]">Vehicle Compatibility</p>
        <div>
          <label htmlFor="shop-filter-make" className="block text-sm text-[#A1A7B4] mb-1.5">
            Make
          </label>
          <select
            id="shop-filter-make"
            value={selectedMake}
            onChange={(e) => {
              setSelectedMake(e.target.value);
              setSelectedModel('all');
              setUseActiveFitment(false);
            }}
            className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7]"
          >
            <option value="all">Any Make</option>
            {Object.keys(VEHICLE_MAKES).map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="shop-filter-model" className="block text-sm text-[#A1A7B4] mb-1.5">
            Model
          </label>
          <select
            id="shop-filter-model"
            value={selectedModel}
            disabled={selectedMake === 'all'}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7] disabled:opacity-50"
          >
            <option value="all">All Models</option>
            {availableModels.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="shop-filter-year" className="block text-sm text-[#A1A7B4] mb-1.5">
            Model Year
          </label>
          <select
            id="shop-filter-year"
            value={selectedYear}
            onChange={(e) => {
              setSelectedYear(e.target.value);
              setUseActiveFitment(false);
            }}
            className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7]"
          >
            <option value="all">Any Year (2012–2026)</option>
            {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012].map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Cap */}
      <div className="pt-3 border-t border-[#232630]">
        <div className="flex items-center justify-between text-sm mb-2">
          <label htmlFor="shop-filter-price" className="font-medium text-[#C4C9D4]">
            Max Price
          </label>
          <span className="font-sku font-semibold text-[#F4F5F7] tabular-slashed">£{maxPrice}</span>
        </div>
        <input
          id="shop-filter-price"
          type="range"
          min={25}
          max={3000}
          step={25}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#DC2626] cursor-pointer"
        />
      </div>

      {/* In Stock Only */}
      <label className="flex items-center gap-3 pt-2 cursor-pointer text-sm text-[#E2E5EC]">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="w-4 h-4 accent-[#DC2626] rounded"
        />
        <span>In stock for next-day dispatch only</span>
      </label>
    </div>
  );

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#22252E]">
        <div>
          <p className="text-sm font-medium text-[#EF4444]">UK Warehouse Catalogue</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
            Genuine OEM &amp; Performance Car Parts
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden px-4 py-2.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-semibold text-[#F4F5F7] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
            <span>{mobileFiltersOpen ? 'Hide Filters' : 'Show Filters'}</span>
          </button>

          <label htmlFor="shop-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="shop-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-[#F4F5F7]"
          >
            <option value="featured">Sort: Featured &amp; Best Sellers</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Customer Rating</option>
          </select>
        </div>
      </div>

      {/* Active Vehicle Fitment Banner */}
      {activeVehicle && (
        <div className="mt-6 bg-[#14171D] border border-[#DC2626]/60 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Car className="w-5 h-5 text-[#EF4444] shrink-0" aria-hidden="true" />
            <div className="text-sm">
              <span className="font-semibold text-[#F4F5F7]">
                Active Vehicle: {activeVehicle.regPlate ? `${activeVehicle.regPlate} · ` : ''}
                {activeVehicle.vehicleLabel}
              </span>
              <span className="text-[#A1A7B4] ml-2">({activeVehicle.engine})</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-2 text-sm text-[#E2E5EC] cursor-pointer">
              <input
                type="checkbox"
                checked={useActiveFitment}
                onChange={(e) => setUseActiveFitment(e.target.checked)}
                className="w-4 h-4 accent-[#DC2626]"
              />
              <span>Only show compatible parts</span>
            </label>
            <Link to="/fitment" className="text-sm text-[#EF4444] hover:underline whitespace-nowrap">
              Change Vehicle
            </Link>
            <button
              type="button"
              onClick={() => {
                setActiveVehicle(null);
                setUseActiveFitment(false);
              }}
              aria-label="Clear saved vehicle"
              className="text-sm text-[#A1A7B4] hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-24 bg-[#121418] border border-[#262933] rounded-lg p-5">{FiltersBody}</div>
        </aside>

        {/* Mobile Filters Panel */}
        {mobileFiltersOpen && (
          <div className="lg:hidden bg-[#121418] border border-[#262933] rounded-lg p-5">{FiltersBody}</div>
        )}

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-5 text-sm text-[#A1A7B4]">
            <span>
              Showing <strong className="text-[#F4F5F7] font-sku">{filteredProducts.length}</strong> of{' '}
              <span className="font-sku">{PRODUCTS.length}</span> genuine parts
            </span>
            <Link to="/fitment" className="text-[#EF4444] hover:underline font-medium">
              Check Reg-Plate Fitment
            </Link>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#121418] border border-[#262933] rounded-lg p-10 text-center space-y-4">
              <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">No Parts Matched Your Filters</h2>
              <p className="text-sm text-[#A1A7B4] max-w-md mx-auto">
                Try clearing your vehicle fitment filter, increasing the maximum price, or searching by OEM reference.
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="venom-cta px-5 py-2.5 rounded-md bg-[#DC2626] text-white text-sm font-semibold cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
