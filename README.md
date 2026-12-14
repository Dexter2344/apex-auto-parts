# Apex Auto Parts — UK E-Commerce Storefront

A production-ready, multi-page UK automotive parts storefront built with React 19, TypeScript, Tailwind CSS v4, and React Router.  
**Concept by Dexter Digitals.**

---

## Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (optional — defaults to http://localhost:4000/api)
cp .env.example .env

# 3. Start development server on port 3000
npm run dev

# 4. Type-check and build for production
npm run lint
npm run build
```

---

## Environment Variables

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `VITE_API_URL` | Optional | `http://localhost:4000/api` | Base URL for all backend REST endpoints consumed by `src/lib/api.ts`. |

No API keys, secrets, or tokens are stored in frontend code.

---

## Backend Integration Handoff (`src/data/products.ts` & `src/lib/api.ts`)

All catalog data and form submissions are isolated from UI components so your backend team can wire live endpoints without touching page layouts.

### 1. Catalog Data (`src/data/products.ts`)
Currently exports `PRODUCTS` (26 realistic UK car parts with stable `id`, `sku`, `oemRef`, `price`, `wasPrice`, `compatibility`, `specs`, `stockCount`), `CATEGORIES`, `BRANDS`, `VEHICLE_MAKES`, and `TESTIMONIALS`.  
Replace with `GET ${API_BASE_URL}/products`, `GET ${API_BASE_URL}/products/:id`, and `GET ${API_BASE_URL}/categories`.

### 2. Mocked Async Functions in `src/lib/api.ts` to Replace
Every form and lookup calls one of these functions:

1. **`createOrder(payload: CreateOrderPayload): Promise<OrderConfirmation>`**  
   - **Target endpoint:** `POST ${API_BASE_URL}/orders`  
   - **Used by:** `src/pages/CheckoutPage.tsx`  
   - **Notes:** Validates cart items, creates payment intent, persists order, returns `orderId` (`APX-YYYY-XXXX`) and DPD dispatch estimate.

2. **`checkFitment(query: FitmentQuery): Promise<FitmentResponse>`**  
   - **Target endpoint:** `POST ${API_BASE_URL}/fitment/check`  
   - **Used by:** `src/pages/HomePage.tsx` (Hero UK Reg Lookup) and `src/pages/FitmentPage.tsx`  
   - **Notes:** Connects to DVLA VES / TecDoc KType lookup to resolve `regPlate` or `make/model/year/engine` into `compatibleProductIds`.

3. **`trackOrder(orderId: string, postcode: string): Promise<TrackOrderResponse>`**  
   - **Target endpoint:** `GET ${API_BASE_URL}/orders/track?orderId=...&postcode=...`  
   - **Used by:** `src/pages/TrackOrderPage.tsx`  
   - **Notes:** Verifies postcode against order record and streams DPD courier tracking milestones.

4. **`subscribeNewsletter(email: string): Promise<{ message: string }>`**  
   - **Target endpoint:** `POST ${API_BASE_URL}/newsletter/subscribe`  
   - **Used by:** `src/pages/HomePage.tsx`

5. **`sendContactMessage(payload: ContactPayload): Promise<{ ticketRef: string; message: string }>`**  
   - **Target endpoint:** `POST ${API_BASE_URL}/contact`  
   - **Used by:** `src/pages/ContactPage.tsx`

6. **`bookWorkshopService(payload: WorkshopBookingPayload): Promise<{ bookingRef: string; message: string }>`**  
   - **Target endpoint:** `POST ${API_BASE_URL}/services/book`  
   - **Used by:** `src/pages/ServicesPage.tsx`

7. **`loginAccount(creds: AccountCredentials): Promise<AccountSession>` & `registerAccount(creds: AccountCredentials): Promise<AccountSession>`**  
   - **Target endpoints:** `POST ${API_BASE_URL}/auth/login` & `POST ${API_BASE_URL}/auth/register`  
   - **Used by:** `src/pages/AccountPage.tsx`

---

## Routes Implemented

- `/` — Home (Hero + UK Reg Lookup + Exploded Brake View, Why-Us, Image Accordion Categories, Best Sellers, Before/After Slider, 3D Parallax Performance Showcase, Brands, Testimonials, Fitting Banner, Newsletter)
- `/shop` — Filterable & sortable catalogue (Category, Brand, Make/Model/Year, Max Price, In-Stock, Reg Fitment, Search)
- `/product/:id` — Product detail with specs, compatibility chart, quick-buy controls
- `/cart` — Persistent `localStorage` basket with free UK shipping bar & promo codes (`APEX10`)
- `/checkout` — Validated UK checkout & order confirmation receipt
- `/fitment` — UK reg-plate & Make/Model/Year/Engine compatibility finder
- `/brands` — Authorised partner brands directory
- `/services` — Workshop fitting, laser alignment & bay booking
- `/about` — UK operations & Milton Keynes hub overview
- `/contact` — Technical & trade support form
- `/faq` — Searchable FAQ accordion
- `/track-order` — Live DPD parcel milestone lookup
- `/account` — Driver login/registration, saved garage & wishlist
