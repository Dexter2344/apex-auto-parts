import { DEMO_VEHICLE_PLATES, PRODUCTS, type Product } from '../data/products';

/**
 * Backend-ready API base URL.
 * Reads VITE_API_URL from environment with localhost fallback for local Express/Node/Go/Python APIs.
 */
export const API_BASE_URL: string =
  (import.meta.env?.VITE_API_URL as string | undefined)?.replace(/\/+$/, '') || 'http://localhost:4000/api';


/** Fetch live backend; on network/HTTP failure fall back to mock so preview still works. */
async function apiFetch<T>(path: string, init: RequestInit | undefined, mock: () => Promise<T>): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error((data as { error?: string }).error || `API ${res.status}`);
    return data as T;
  } catch (err) {
    // Validation errors from a reachable backend should surface; unreachable backend falls back.
    if (err instanceof TypeError) return mock();
    throw err;
  }
}
const post = (body: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(body) });

const delay = (ms = 420) => new Promise((resolve) => setTimeout(resolve, ms));

export interface CartOrderItem {
  productId: string;
  sku: string;
  name: string;
  price: number;
  qty: number;
}

export interface CreateOrderPayload {
  customer: {
    fullName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    postcode: string;
  };
  deliveryMethod: 'dpd-next-day' | 'dpd-saturday' | 'workshop-collect';
  paymentMethod: 'card' | 'apple-pay' | 'klarna';
  promoCode?: string;
  vehicleReg?: string;
  items: CartOrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
}

export interface OrderConfirmation {
  orderId: string;
  createdAt: string;
  status: 'Confirmed — Preparing in Milton Keynes Hub';
  estimatedDelivery: string;
  trackingCourier: string;
  payload: CreateOrderPayload;
}

export interface FitmentQuery {
  regPlate?: string;
  make?: string;
  model?: string;
  year?: number;
  engine?: string;
}

export interface FitmentResponse {
  matched: boolean;
  vehicleLabel: string;
  regPlate?: string;
  make: string;
  model: string;
  year: number;
  engine: string;
  compatibleProductIds: string[];
  compatibleCount: number;
}

export interface TrackingEvent {
  timestamp: string;
  location: string;
  title: string;
  completed: boolean;
}

export interface TrackOrderResponse {
  orderId: string;
  postcode: string;
  status: string;
  courier: string;
  courierRef: string;
  estimatedWindow: string;
  itemsSummary: string;
  events: TrackingEvent[];
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  regPlate?: string;
  topic: string;
  message: string;
}

export interface WorkshopBookingPayload {
  serviceType: string;
  hubLocation: 'Milton Keynes HQ' | 'Birmingham Hub' | 'Manchester North';
  preferredDate: string;
  regPlate: string;
  fullName: string;
  email: string;
  phone: string;
  notes?: string;
}

export interface AccountCredentials {
  email: string;
  password: string;
  fullName?: string;
  defaultVehicleReg?: string;
}

export interface AccountSession {
  userId: string;
  fullName: string;
  email: string;
  accountTier: 'Enthusiast Member' | 'Trade Partner';
  defaultVehicleReg?: string;
}

export function productMatchesVehicle(product: Product, make?: string, model?: string, year?: number): boolean {
  if (!make) return true;
  return product.compatibility.some((c) => {
    const makeOk = c.make.toLowerCase() === make.toLowerCase();
    const modelOk =
      !model ||
      c.model === 'All Models' ||
      c.model.toLowerCase().includes(model.toLowerCase()) ||
      model.toLowerCase().includes(c.model.toLowerCase());
    const yearOk = !year || (year >= c.yearFrom && year <= c.yearTo);
    return makeOk && modelOk && yearOk;
  });
}

/**
 * POST ${API_BASE_URL}/orders
 * Mock implementation for frontend preview; swap body with fetch(`${API_BASE_URL}/orders`, ...) when backend is live.
 */
async function mockCreateOrder(payload: CreateOrderPayload): Promise<OrderConfirmation> {
  await delay(550);
  if (!payload.items.length) {
    throw new Error('Your basket is empty.');
  }
  const suffix = Math.floor(1000 + Math.random() * 9000);
  const orderId = `APX-2026-${suffix}`;
  const estimatedDelivery =
    payload.deliveryMethod === 'workshop-collect'
      ? 'Ready tomorrow from 08:30 at Milton Keynes Hub'
      : payload.deliveryMethod === 'dpd-saturday'
      ? 'Guaranteed Saturday 08:00–12:00 via DPD UK'
      : 'Tomorrow by 13:00 via DPD Next-Day Tracked';

  return {
    orderId,
    createdAt: new Date().toISOString(),
    status: 'Confirmed — Preparing in Milton Keynes Hub',
    estimatedDelivery,
    trackingCourier: 'DPD UK Priority Express',
    payload,
  };
}

/**
 * POST ${API_BASE_URL}/fitment/check
 * Resolves UK registration plate (DVLA / TecDoc lookup on real backend) or Make/Model/Year/Engine.
 */
async function mockCheckFitment(query: FitmentQuery): Promise<FitmentResponse> {
  await delay(380);
  let resolvedMake = query.make || '';
  let resolvedModel = query.model || '';
  let resolvedYear = query.year || 2020;
  let resolvedEngine = query.engine || '2.0 TSI / Performance Spec';
  const cleanPlate = query.regPlate ? query.regPlate.toUpperCase().replace(/\s+/g, '') : '';

  if (cleanPlate) {
    const known = DEMO_VEHICLE_PLATES[cleanPlate];
    if (known) {
      resolvedMake = known.make;
      resolvedModel = known.model;
      resolvedYear = known.year;
      resolvedEngine = known.engine;
    } else {
      // Deterministic realistic fallback for any valid UK registration string so every reg plate produces a usable fitment result
      const charCode = cleanPlate.charCodeAt(0) + cleanPlate.charCodeAt(cleanPlate.length - 1);
      const presets = [
        { make: 'BMW', model: '3 Series (F30/G20)', year: 2019, engine: '2.0T B48 (258 bhp)' },
        { make: 'Volkswagen', model: 'Golf GTI / R (Mk7/Mk8)', year: 2020, engine: '2.0 TSI EA888 (245 bhp)' },
        { make: 'Audi', model: 'A3 / S3 / RS3 (8V/8Y)', year: 2021, engine: '2.0 TFSI Quattro (310 bhp)' },
        { make: 'Ford', model: 'Fiesta ST (Mk8)', year: 2020, engine: '1.5 EcoBoost 3-Cyl (200 bhp)' },
      ];
      const chosen = presets[charCode % presets.length];
      resolvedMake = chosen.make;
      resolvedModel = chosen.model;
      resolvedYear = chosen.year;
      resolvedEngine = chosen.engine;
    }
  }

  if (!resolvedMake) {
    throw new Error('Please enter a UK registration plate or select a vehicle make.');
  }

  const compatible = PRODUCTS.filter((p) => productMatchesVehicle(p, resolvedMake, resolvedModel, resolvedYear));
  const formattedPlate = cleanPlate
    ? cleanPlate.length > 4
      ? `${cleanPlate.slice(0, 4)} ${cleanPlate.slice(4)}`
      : cleanPlate
    : undefined;

  return {
    matched: compatible.length > 0,
    vehicleLabel: `${resolvedYear} ${resolvedMake} ${resolvedModel}`,
    regPlate: formattedPlate,
    make: resolvedMake,
    model: resolvedModel,
    year: resolvedYear,
    engine: resolvedEngine,
    compatibleProductIds: compatible.map((p) => p.id),
    compatibleCount: compatible.length,
  };
}

/**
 * GET ${API_BASE_URL}/orders/track?orderId=...&postcode=...
 */
async function mockTrackOrder(orderId: string, postcode: string): Promise<TrackOrderResponse> {
  await delay(420);
  const cleanId = orderId.trim().toUpperCase();
  if (!cleanId.startsWith('APX-') && cleanId.length < 5) {
    throw new Error('Please enter a valid Apex order reference (e.g. APX-2026-8419).');
  }

  return {
    orderId: cleanId,
    postcode: postcode.trim().toUpperCase() || 'MK10 0BA',
    status: 'Out for Delivery with DPD UK',
    courier: 'DPD UK Next-Day Priority',
    courierRef: `1550 8492 ${cleanId.slice(-4)}`,
    estimatedWindow: 'Today between 11:15 and 12:15 (Driver: Liam — Van 14)',
    itemsSummary: 'Brembo Xtra Drilled Discs + Bosch P7159 Oil Filter',
    events: [
      {
        timestamp: 'Today · 07:42',
        location: 'DPD Local Depot — Northamptonshire',
        title: 'Loaded onto delivery van for 1-hour timed slot',
        completed: true,
      },
      {
        timestamp: 'Yesterday · 21:18',
        location: 'DPD Superhub — Hinckley',
        title: 'Sorted & cleared national express hub',
        completed: true,
      },
      {
        timestamp: 'Yesterday · 16:04',
        location: 'Apex Auto Parts Hub — Milton Keynes',
        title: 'Picked, torque-verified & handed to DPD',
        completed: true,
      },
      {
        timestamp: 'Yesterday · 14:22',
        location: 'Online Checkout',
        title: 'Order confirmed & allocated from UK stock',
        completed: true,
      },
    ],
  };
}

/**
 * POST ${API_BASE_URL}/newsletter/subscribe
 */
async function mockSubscribeNewsletter(email: string): Promise<{ message: string }> {
  await delay(350);
  if (!email.includes('@') || !email.includes('.')) {
    throw new Error('Please enter a valid email address.');
  }
  return {
    message: `Subscribed ${email}. Use code APEX10 at checkout for 10% off your first order.`,
  };
}

/**
 * POST ${API_BASE_URL}/contact
 */
async function mockSendContactMessage(payload: ContactPayload): Promise<{ ticketRef: string; message: string }> {
  await delay(460);
  if (!payload.name.trim() || !payload.email.includes('@') || payload.message.trim().length < 10) {
    throw new Error('Please complete your name, valid email, and message (at least 10 characters).');
  }
  const ticketNum = Math.floor(10000 + Math.random() * 89999);
  return {
    ticketRef: `TKT-${ticketNum}`,
    message: 'Enquiry received by our Milton Keynes technical desk. Expect a reply within 2 working hours.',
  };
}

/**
 * POST ${API_BASE_URL}/services/book
 */
async function mockBookWorkshopService(payload: WorkshopBookingPayload): Promise<{ bookingRef: string; message: string }> {
  await delay(480);
  if (!payload.fullName.trim() || !payload.regPlate.trim() || !payload.preferredDate) {
    throw new Error('Please provide your name, registration plate, and preferred fitting date.');
  }
  const bookingNum = Math.floor(2000 + Math.random() * 7999);
  return {
    bookingRef: `BAY-${bookingNum}`,
    message: `Provisional bay held at ${payload.hubLocation} for ${payload.regPlate.toUpperCase()} on ${payload.preferredDate}.`,
  };
}

/**
 * POST ${API_BASE_URL}/auth/login
 */
async function mockLoginAccount(creds: AccountCredentials): Promise<AccountSession> {
  await delay(400);
  if (!creds.email.includes('@') || creds.password.length < 6) {
    throw new Error('Enter a valid email and password (minimum 6 characters).');
  }
  const nameFromEmail = creds.email.split('@')[0].replace(/[._-]/g, ' ');
  const formattedName = nameFromEmail.replace(/\b\w/g, (c) => c.toUpperCase());
  return {
    userId: 'usr-uk-1042',
    fullName: creds.fullName || formattedName,
    email: creds.email,
    accountTier: creds.email.toLowerCase().includes('trade') ? 'Trade Partner' : 'Enthusiast Member',
    defaultVehicleReg: creds.defaultVehicleReg || 'AB19 XYZ',
  };
}

/**
 * POST ${API_BASE_URL}/auth/register
 */
async function mockRegisterAccount(creds: AccountCredentials): Promise<AccountSession> {
  await delay(450);
  if (!creds.fullName || !creds.email.includes('@') || creds.password.length < 6) {
    throw new Error('Provide full name, valid email, and password (minimum 6 characters).');
  }
  return {
    userId: `usr-uk-${Math.floor(2000 + Math.random() * 7999)}`,
    fullName: creds.fullName,
    email: creds.email,
    accountTier: 'Enthusiast Member',
    defaultVehicleReg: creds.defaultVehicleReg?.toUpperCase() || undefined,
  };
}

// ---- Live-wired exports (fetch backend, mock fallback) ----
export async function createOrder(payload: CreateOrderPayload): Promise<OrderConfirmation> {
  return apiFetch('/orders', post(payload), () => mockCreateOrder(payload));
}
export async function checkFitment(query: FitmentQuery): Promise<FitmentResponse> {
  return apiFetch('/fitment/check', post(query), () => mockCheckFitment(query));
}
export async function trackOrder(orderId: string, postcode: string): Promise<TrackOrderResponse> {
  return apiFetch(`/orders/track?orderId=${encodeURIComponent(orderId)}&postcode=${encodeURIComponent(postcode)}`, undefined, () => mockTrackOrder(orderId, postcode));
}
export async function subscribeNewsletter(email: string): Promise<{ message: string }> {
  return apiFetch('/newsletter/subscribe', post({ email }), () => mockSubscribeNewsletter(email));
}
export async function sendContactMessage(payload: ContactPayload): Promise<{ ticketRef: string; message: string }> {
  return apiFetch('/contact', post(payload), () => mockSendContactMessage(payload));
}
export async function bookWorkshopService(payload: WorkshopBookingPayload): Promise<{ bookingRef: string; message: string }> {
  return apiFetch('/services/book', post(payload), () => mockBookWorkshopService(payload));
}
export async function loginAccount(creds: AccountCredentials): Promise<AccountSession> {
  return apiFetch('/auth/login', post(creds), () => mockLoginAccount(creds));
}
export async function registerAccount(creds: AccountCredentials): Promise<AccountSession> {
  return apiFetch('/auth/register', post(creds), () => mockRegisterAccount(creds));
}
