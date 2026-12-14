import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Headphones, Search, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { BeforeAfterSlider } from '../components/effects/BeforeAfterSlider';
import { CategoryAccordion } from '../components/effects/CategoryAccordion';
import { ExplodedBrakeHero } from '../components/effects/ExplodedBrakeHero';
import { ParallaxProductStage } from '../components/effects/ParallaxProductStage';
import { useStore } from '../context/StoreContext';
import { BRANDS, GENERATED_IMAGES, PRODUCTS, TESTIMONIALS } from '../data/products';
import { checkFitment, subscribeNewsletter } from '../lib/api';

const WHY_US_ITEMS = [
  {
    icon: ShieldCheck,
    title: '100% Genuine OEM & Motorsport',
    detail: 'Authorised UK distributor stock — zero counterfeit or grey-import parts.',
  },
  {
    icon: CheckCircle2,
    title: '2-Year Minimum Warranty',
    detail: 'Unlimited-mileage UK manufacturer warranty on every service and brake part.',
  },
  {
    icon: Truck,
    title: 'Order by 4pm for Tomorrow',
    detail: 'Tracked DPD Next-Day dispatch from Milton Keynes. Free UK shipping over £75.',
  },
  {
    icon: Headphones,
    title: 'UK Motorsport Tech Support',
    detail: 'Speak directly to time-served technicians before ordering on 0800 048 9210.',
  },
];

export function HomePage() {
  const { setActiveVehicle, pushToast } = useStore();
  const navigate = useNavigate();

  const [regInput, setRegInput] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState('');

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterBusy, setNewsletterBusy] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState('');
  const [newsletterErr, setNewsletterErr] = useState('');

  const bestSellers = PRODUCTS.filter((p) => p.bestSeller).slice(0, 6);

  const handleRegLookup = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = regInput.trim().toUpperCase();
    if (cleaned.length < 4) {
      setRegError('Enter a valid UK registration plate (e.g. AB19 XYZ).');
      return;
    }
    setRegError('');
    setRegLoading(true);
    try {
      const result = await checkFitment({ regPlate: cleaned });
      setActiveVehicle(result);
      pushToast(`Matched ${result.vehicleLabel} (${result.compatibleCount} compatible parts)`);
      navigate('/shop');
    } catch (err) {
      setRegError(err instanceof Error ? err.message : 'Unable to check registration plate.');
    } finally {
      setRegLoading(false);
    }
  };

  const handleNewsletter = async (e: FormEvent) => {
    e.preventDefault();
    setNewsletterErr('');
    setNewsletterMsg('');
    setNewsletterBusy(true);
    try {
      const res = await subscribeNewsletter(newsletterEmail);
      setNewsletterMsg(res.message);
      setNewsletterEmail('');
    } catch (err) {
      setNewsletterErr(err instanceof Error ? err.message : 'Subscription failed.');
    } finally {
      setNewsletterBusy(false);
    }
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88svh] flex items-center overflow-hidden border-b border-[#22252E]">
        <img
          src={GENERATED_IMAGES.heroWorkshop}
          alt="British performance coupe inside Apex Auto Parts UK workshop bay"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 apex-scrim-hero" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Dominant Anchor */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-semibold text-[#EF4444] tracking-wide">
                UK Genuine OEM &amp; Performance Parts · Milton Keynes Hub
              </p>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[0.98] max-w-2xl">
                Precision Parts Matched to Your Reg. Delivered Tomorrow.
              </h1>

              <p className="text-base sm:text-lg text-[#D1D5DF] max-w-xl leading-relaxed">
                From Brembo brake kits and Bilstein coilovers to Bosch OEM service filters — enter your UK registration
                plate to lock in guaranteed first-time fitment.
              </p>

              {/* UK Reg Plate Fitment Search */}
              <form
                onSubmit={handleRegLookup}
                className="bg-[#121418]/95 border border-[#2C303D] rounded-lg p-3 sm:p-4 max-w-xl apex-shadow"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-stretch flex-1 rounded-md overflow-hidden border border-[#323644] bg-[#FACC15]">
                    <div className="bg-[#1D4ED8] text-white px-2.5 flex flex-col items-center justify-center text-sm font-bold leading-none shrink-0">
                      <span>UK</span>
                    </div>
                    <label htmlFor="hero-reg-input" className="sr-only">
                      Enter UK registration plate
                    </label>
                    <input
                      id="hero-reg-input"
                      type="text"
                      value={regInput}
                      onChange={(e) => setRegInput(e.target.value.toUpperCase())}
                      placeholder="ENTER REG (AB19 XYZ)"
                      maxLength={9}
                      className="w-full px-3.5 py-3 bg-[#FACC15] text-[#111827] placeholder:text-[#4B5563] font-sku font-bold text-base uppercase tracking-wider focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={regLoading}
                    className="venom-cta px-6 py-3 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    <span>{regLoading ? 'Checking Reg...' : 'Find My Parts'}</span>
                  </button>
                </div>

                {regError && <p className="text-sm text-[#F87171] mt-2">{regError}</p>}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#A1A7B4]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span>Try sample reg:</span>
                    {['AB19 XYZ', 'YP21 VRS', 'ST22 ECO'].map((plate) => (
                      <button
                        key={plate}
                        type="button"
                        onClick={() => setRegInput(plate)}
                        className="font-sku text-sm text-[#E4E6EB] hover:text-[#EF4444] underline underline-offset-4 cursor-pointer"
                      >
                        {plate}
                      </button>
                    ))}
                  </div>
                  <Link to="/fitment" className="text-[#EF4444] hover:underline font-medium whitespace-nowrap">
                    Select Make / Model instead
                  </Link>
                </div>
              </form>

              {/* Single-row summary bar */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#C4C9D4] pt-1">
                <span>Order by 4pm Mon–Fri for Next-Day DPD</span>
                <span aria-hidden="true">·</span>
                <span>Free UK Delivery over £75</span>
                <span aria-hidden="true">·</span>
                <span>2-Year Minimum Warranty</span>
              </div>
            </div>

            {/* Right Exploded View Hero Module */}
            <div className="lg:col-span-5">
              <ExplodedBrakeHero />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY US STRIP */}
      <section aria-label="Why choose Apex Auto Parts" className="bg-[#121418] border-b border-[#22252E]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-[#1A1D24] border border-[#2B2F3B] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-[#F4F5F7]">{item.title}</h2>
                    <p className="text-sm text-[#A1A7B4] mt-1 leading-snug">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. IMAGE ACCORDION CATEGORIES */}
      <CategoryAccordion />

      {/* 4. BEST SELLERS GRID */}
      <section aria-labelledby="bestsellers-heading" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-medium text-[#EF4444]">Fastest Moving UK Stock</p>
            <h2 id="bestsellers-heading" className="font-display text-3xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
              Workshop &amp; Enthusiast Best Sellers
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F5F7] hover:text-[#EF4444] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Full Catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. BEFORE/AFTER SLIDER + 3D PARALLAX FEATURED PERFORMANCE */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <BeforeAfterSlider />
          <ParallaxProductStage />
        </div>
      </section>

      {/* 6. SHOP BY BRAND ROW */}
      <section aria-labelledby="brands-heading" className="bg-[#121418] border-y border-[#22252E] py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#EF4444]">Authorised UK Stockist</p>
              <h2 id="brands-heading" className="font-display text-3xl sm:text-4xl font-bold text-[#F4F5F7] mt-1">
                Shop by Manufacturer
              </h2>
            </div>
            <Link
              to="/brands"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4F5F7] hover:text-[#EF4444] whitespace-nowrap"
            >
              <span>Explore All Partner Brands</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {BRANDS.map((brand) => (
              <Link
                key={brand.id}
                to={`/shop?brand=${encodeURIComponent(brand.name)}`}
                className="group bg-[#17191E] border border-[#262933] hover:border-[#DC2626] rounded-lg p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <span className="font-display text-2xl font-bold text-[#F4F5F7] group-hover:text-[#EF4444] transition-colors">
                  {brand.name}
                </span>
                <span className="text-sm text-[#A1A7B4]">{brand.country}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS WITH HANGING QUOTE MARKS */}
      <section aria-labelledby="testimonials-heading" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <p className="text-sm font-medium text-[#EF4444]">Verified UK Drivers &amp; Trade Garages</p>
          <h2 id="testimonials-heading" className="font-display text-3xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
            Built on First-Time Fitment
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="relative bg-[#14161B] border border-[#262933] rounded-lg p-7 pt-10 flex flex-col justify-between gap-6"
            >
              {/* Hanging opening quote mark */}
              <span
                aria-hidden="true"
                className="font-display text-6xl leading-none font-extrabold text-[#DC2626] select-none -mt-4 block"
              >
                &ldquo;
              </span>
              <p className="text-base text-[#E2E5EC] leading-relaxed -mt-3">{t.quote}</p>
              <footer className="pt-4 border-t border-[#232630] space-y-1">
                <p className="text-base font-semibold text-[#F4F5F7]">{t.author}</p>
                <p className="text-sm text-[#A1A7B4]">{t.role}</p>
                <p className="text-sm font-medium text-[#4ADE80]">{t.outcome}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 8. FITTING SERVICE BANNER + NEWSLETTER */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 space-y-8">
        <div className="relative rounded-lg overflow-hidden border border-[#2C303D] bg-[#14161B] p-8 sm:p-12 apex-shadow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#EF4444]">
                <Wrench className="w-4 h-4" aria-hidden="true" />
                <span>In-House Fitting Bays · Milton Keynes, Birmingham &amp; Manchester</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
                Need Fitting, Laser Alignment or Diagnostics?
              </h2>
              <p className="text-base text-[#C4C9D4] max-w-2xl leading-relaxed">
                Buy your parts online and book a same-week workshop bay. Our motorsport technicians fit coilovers, big
                brake kits, clutches, and perform full Hunter 4-wheel alignment while you wait.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/services"
                className="venom-cta px-6 py-3.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>Book Fitting &amp; Diagnostics</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F5F7]">
              Get 10% Off Your First Order + Restock Alerts
            </h2>
            <p className="text-sm text-[#A1A7B4]">
              Seasonal brake service bundles, trackday tech guides, and UK warehouse drops. Zero spam.
            </p>
          </div>

          <form onSubmit={handleNewsletter} className="w-full lg:w-auto lg:min-w-[440px]">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="you@domain.co.uk"
                className="flex-1 h-12 px-4 rounded-md bg-[#17191E] border border-[#2C303D] text-sm text-[#F4F5F7] placeholder:text-[#7E8492]"
              />
              <button
                type="submit"
                disabled={newsletterBusy}
                className="venom-cta h-12 px-6 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                {newsletterBusy ? 'Joining...' : 'Claim 10% Code'}
              </button>
            </div>
            {newsletterMsg && <p className="text-sm text-[#4ADE80] mt-2">{newsletterMsg}</p>}
            {newsletterErr && <p className="text-sm text-[#F87171] mt-2">{newsletterErr}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}
