import { FormEvent, useState } from 'react';
import { ArrowRight, Car, CheckCircle2, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { DEMO_VEHICLE_PLATES, PRODUCTS, VEHICLE_MAKES } from '../data/products';
import { checkFitment } from '../lib/api';

export function FitmentPage() {
  const { activeVehicle, setActiveVehicle, pushToast } = useStore();

  const [regPlate, setRegPlate] = useState(activeVehicle?.regPlate || '');
  const [make, setMake] = useState(activeVehicle?.make || 'BMW');
  const [model, setModel] = useState(activeVehicle?.model || VEHICLE_MAKES['BMW'].models[0]);
  const [year, setYear] = useState(String(activeVehicle?.year || 2020));
  const [engine, setEngine] = useState(activeVehicle?.engine || VEHICLE_MAKES['BMW'].engines[0]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await checkFitment({ regPlate });
      setActiveVehicle(res);
      pushToast(`Vehicle locked: ${res.vehicleLabel}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to lookup registration.');
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await checkFitment({
        make,
        model,
        year: Number(year),
        engine,
      });
      setActiveVehicle(res);
      pushToast(`Vehicle locked: ${res.vehicleLabel}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to match vehicle.');
    } finally {
      setLoading(false);
    }
  };

  const matchedProducts = activeVehicle
    ? PRODUCTS.filter((p) => activeVehicle.compatibleProductIds.includes(p.id))
    : [];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="pb-6 border-b border-[#22252E]">
        <p className="text-sm font-medium text-[#EF4444]">UK DVLA &amp; TecDoc Fitment Checker</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
          Find Guaranteed Compatible Parts
        </h1>
        <p className="text-base text-[#A1A7B4] mt-2 max-w-2xl">
          Enter your UK registration plate or select your exact make, model, year, and engine specification to filter the
          entire Apex catalogue.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Reg Plate Lookup */}
        <form
          onSubmit={handleRegSubmit}
          className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">1. Lookup by UK Reg Plate</h2>
          <div className="flex items-stretch rounded-md overflow-hidden border border-[#323644] bg-[#FACC15]">
            <div className="bg-[#1D4ED8] text-white px-3 flex items-center justify-center text-sm font-bold shrink-0">
              UK
            </div>
            <label htmlFor="fitment-reg-input" className="sr-only">
              UK Registration Plate
            </label>
            <input
              id="fitment-reg-input"
              type="text"
              value={regPlate}
              onChange={(e) => setRegPlate(e.target.value.toUpperCase())}
              placeholder="ENTER REG (E.G. AB19 XYZ)"
              maxLength={9}
              className="w-full px-4 py-3.5 bg-[#FACC15] text-[#111827] placeholder:text-[#4B5563] font-sku font-bold text-lg uppercase tracking-wider focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-[#A1A7B4]">
            <span>Sample UK plates:</span>
            {Object.keys(DEMO_VEHICLE_PLATES).map((plate) => (
              <button
                key={plate}
                type="button"
                onClick={() => setRegPlate(plate)}
                className="font-sku text-[#E4E6EB] hover:text-[#EF4444] underline underline-offset-4 cursor-pointer"
              >
                {plate}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="venom-cta w-full h-12 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{loading ? 'Looking Up Vehicle...' : 'Check Registration Plate'}</span>
          </button>
        </form>

        {/* Make / Model / Year / Engine */}
        <form
          onSubmit={handleManualSubmit}
          className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 space-y-4"
        >
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">2. Select Make, Model &amp; Engine</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fit-make" className="block text-sm text-[#C4C9D4] mb-1.5">
                Make
              </label>
              <select
                id="fit-make"
                value={make}
                onChange={(e) => {
                  const nextMake = e.target.value;
                  setMake(nextMake);
                  setModel(VEHICLE_MAKES[nextMake].models[0]);
                  setEngine(VEHICLE_MAKES[nextMake].engines[0]);
                }}
                className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              >
                {Object.keys(VEHICLE_MAKES).map((mk) => (
                  <option key={mk} value={mk}>
                    {mk}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="fit-year" className="block text-sm text-[#C4C9D4] mb-1.5">
                Year
              </label>
              <select
                id="fit-year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              >
                {[2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014].map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="fit-model" className="block text-sm text-[#C4C9D4] mb-1.5">
                Model Platform
              </label>
              <select
                id="fit-model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              >
                {VEHICLE_MAKES[make].models.map((mdl) => (
                  <option key={mdl} value={mdl}>
                    {mdl}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="fit-engine" className="block text-sm text-[#C4C9D4] mb-1.5">
                Engine Variant
              </label>
              <select
                id="fit-engine"
                value={engine}
                onChange={(e) => setEngine(e.target.value)}
                className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
              >
                {VEHICLE_MAKES[make].engines.map((eng) => (
                  <option key={eng} value={eng}>
                    {eng}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="venom-cta w-full h-12 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Car className="w-4 h-4" aria-hidden="true" />
            <span>Match Parts to Vehicle</span>
          </button>
        </form>
      </div>

      {error && <p className="text-sm text-[#F87171]">{error}</p>}

      {activeVehicle && (
        <section className="space-y-6 pt-4 border-t border-[#22252E]">
          <div className="bg-[#121B16] border border-[#22C55E]/40 rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#4ADE80] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="text-lg font-bold text-white">
                  Matched: {activeVehicle.regPlate ? `${activeVehicle.regPlate} · ` : ''}
                  {activeVehicle.vehicleLabel}
                </h2>
                <p className="text-sm text-[#A7F3D0]">
                  {activeVehicle.engine} · {matchedProducts.length} guaranteed compatible parts in UK stock
                </p>
              </div>
            </div>
            <Link
              to="/shop"
              className="venom-cta px-5 py-2.5 rounded-md bg-[#DC2626] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <span>Filter Full Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
