import { FormEvent, useState } from 'react';
import { Car, Heart, LogOut, Package, ShoppingBag, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { loginAccount, registerAccount } from '../lib/api';

export function AccountPage() {
  const { account, setAccount, wishlist, orders, activeVehicle, pushToast } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [regPlate, setRegPlate] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const session =
        mode === 'login'
          ? await loginAccount({ email, password })
          : await registerAccount({ fullName, email, password, defaultVehicleReg: regPlate });
      setAccount(session);
      pushToast(`Signed in as ${session.fullName}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#22252E]">
        <div>
          <p className="text-sm font-medium text-[#EF4444]">Driver Portal &amp; Saved Garage</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">
            {account ? `Welcome back, ${account.fullName}` : 'Account & Saved Parts'}
          </h1>
        </div>
        {account && (
          <button
            type="button"
            onClick={() => {
              setAccount(null);
              pushToast('Signed out of Apex account');
            }}
            className="px-4 py-2.5 rounded-md bg-[#17191E] border border-[#2C303D] hover:border-[#DC2626] text-sm font-semibold text-[#F4F5F7] inline-flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        )}
      </div>

      {!account ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex gap-2 p-1 rounded-md bg-[#17191E] border border-[#262933] w-fit">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`px-4 py-2 rounded text-sm font-semibold cursor-pointer ${
                  mode === 'login' ? 'bg-[#DC2626] text-white' : 'text-[#A1A7B4] hover:text-white'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`px-4 py-2 rounded text-sm font-semibold cursor-pointer ${
                  mode === 'register' ? 'bg-[#DC2626] text-white' : 'text-[#A1A7B4] hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label htmlFor="acc-name" className="block text-sm text-[#C4C9D4] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="acc-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Callum Henderson"
                    className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                  />
                </div>
              )}

              <div>
                <label htmlFor="acc-email" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="acc-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="driver@domain.co.uk"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>

              <div>
                <label htmlFor="acc-pass" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Password (min 6 characters) *
                </label>
                <input
                  id="acc-pass"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor="acc-reg" className="block text-sm text-[#C4C9D4] mb-1.5">
                    Primary UK Registration Plate (Optional)
                  </label>
                  <input
                    id="acc-reg"
                    value={regPlate}
                    onChange={(e) => setRegPlate(e.target.value.toUpperCase())}
                    placeholder="AB19 XYZ"
                    className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-white"
                  />
                </div>
              )}

              {error && <p className="text-sm text-[#F87171]">{error}</p>}

              <button
                type="submit"
                disabled={busy}
                className="venom-cta w-full h-12 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <User className="w-4 h-4" aria-hidden="true" />
                <span>{busy ? 'Authenticating...' : mode === 'login' ? 'Sign In' : 'Create Apex Account'}</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-6 bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">Saved in This Browser</h2>
            <p className="text-sm text-[#A1A7B4]">
              Even before signing in, your saved vehicle, wishlist ({wishlistedProducts.length}), and session orders (
              {orders.length}) are stored locally.
            </p>
            <div className="space-y-3 text-sm">
              <div className="p-4 rounded-md bg-[#17191E] border border-[#262933] flex items-center justify-between">
                <span className="text-[#C4C9D4]">Active Reg / Vehicle</span>
                <span className="font-semibold text-white">
                  {activeVehicle ? activeVehicle.vehicleLabel : 'None selected'}
                </span>
              </div>
              <div className="p-4 rounded-md bg-[#17191E] border border-[#262933] flex items-center justify-between">
                <span className="text-[#C4C9D4]">Wishlisted Parts</span>
                <span className="font-sku font-semibold text-white">{wishlistedProducts.length}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-2">
            <User className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
            <p className="text-sm text-[#A1A7B4]">{account.accountTier}</p>
            <p className="text-lg font-bold text-white">{account.email}</p>
          </div>
          <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-2">
            <Car className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
            <p className="text-sm text-[#A1A7B4]">Saved Vehicle</p>
            <p className="text-lg font-bold text-white">
              {activeVehicle ? activeVehicle.vehicleLabel : account.defaultVehicleReg || 'No vehicle locked'}
            </p>
          </div>
          <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-2">
            <Package className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
            <p className="text-sm text-[#A1A7B4]">Recent Orders</p>
            <p className="text-lg font-bold font-sku text-white">{orders.length} placed</p>
          </div>
        </div>
      )}

      {/* Order History */}
      {orders.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">Order History</h2>
          <div className="space-y-3">
            {orders.map((ord) => (
              <div
                key={ord.orderId}
                className="bg-[#121418] border border-[#262933] rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-sku font-bold text-lg text-white">{ord.orderId}</p>
                  <p className="text-sm text-[#A1A7B4]">
                    {ord.payload.items.length} item(s) · {ord.estimatedDelivery}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-sku font-bold text-lg text-white">£{ord.payload.total.toFixed(2)}</span>
                  <Link
                    to={`/track-order?orderId=${encodeURIComponent(ord.orderId)}`}
                    className="px-4 py-2 rounded-md bg-[#17191E] border border-[#2C303D] hover:border-[#DC2626] text-sm font-semibold text-white whitespace-nowrap"
                  >
                    Track Parcel
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Wishlist */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Heart className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7]">
            Saved Wishlist ({wishlistedProducts.length})
          </h2>
        </div>

        {wishlistedProducts.length === 0 ? (
          <div className="bg-[#121418] border border-[#262933] rounded-lg p-8 text-center space-y-3">
            <p className="text-base text-[#A1A7B4]">
              Tap the heart icon on any part in the catalogue to save it to your build list.
            </p>
            <Link
              to="/shop"
              className="venom-cta inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#DC2626] text-white text-sm font-semibold"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Browse Parts</span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
