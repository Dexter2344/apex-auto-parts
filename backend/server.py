#!/usr/bin/env python3
"""Apex Auto Parts backend API — Python stdlib only, SQLite persistence.

Run: python3 backend/server.py [PORT]   (PORT env also honoured, default 4000)
Endpoints (each also available without the /api prefix):
  GET  /  and  GET /api/health
  GET  /api/products
  POST /api/orders              GET /api/orders/track?orderId=&postcode=
  POST /api/fitment/check
  POST /api/newsletter/subscribe
  POST /api/contact
  POST /api/services/book
  POST /api/auth/register       POST /api/auth/login
"""
import hashlib, hmac, json, os, random, re, secrets, sqlite3, sys
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse, parse_qs

BASE = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.environ.get("APEX_DB", os.path.join(BASE, "apex.db"))
SEED = json.load(open(os.path.join(BASE, "seed_products.json")))
PRODUCTS, PLATES = SEED["products"], SEED["demoPlates"]


def db():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.executescript("""
    CREATE TABLE IF NOT EXISTS orders(
      order_id TEXT PRIMARY KEY, created_at TEXT, status TEXT,
      postcode TEXT, payload TEXT);
    CREATE TABLE IF NOT EXISTS bookings(
      ref TEXT PRIMARY KEY, created_at TEXT, payload TEXT);
    CREATE TABLE IF NOT EXISTS contacts(
      ref TEXT PRIMARY KEY, created_at TEXT, payload TEXT);
    CREATE TABLE IF NOT EXISTS newsletter(
      email TEXT PRIMARY KEY, created_at TEXT);
    CREATE TABLE IF NOT EXISTS users(
      id TEXT PRIMARY KEY, email TEXT UNIQUE, full_name TEXT,
      salt TEXT, pw_hash TEXT, tier TEXT, vehicle_reg TEXT, created_at TEXT);
    """)
    return conn


CONN = db()
now = lambda: datetime.now(timezone.utc).isoformat()


def hash_pw(password, salt):
    return hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt), 120_000).hex()


def matches(product, make, model, year):
    if not make:
        return True
    for c in product.get("compatibility", []):
        if c["make"].lower() != make.lower():
            continue
        model_ok = (not model or c["model"] == "All Models"
                    or c["model"].lower() in model.lower()
                    or model.lower() in c["model"].lower())
        year_ok = not year or (c["yearFrom"] <= year <= c["yearTo"])
        if model_ok and year_ok:
            return True
    return False


class Handler(BaseHTTPRequestHandler):
    def _send(self, code, obj):
        body = json.dumps(obj).encode()
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self._send(204, {})

    def _body(self):
        try:
            return json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        except (ValueError, TypeError):
            return {}

    def _path(self):
        p = urlparse(self.path).path.rstrip("/") or "/"
        return p[4:] if p.startswith("/api/") else p

    def do_GET(self):
        path, q = self._path(), parse_qs(urlparse(self.path).query)
        if path in ("/", "/health"):
            return self._send(200, {"status": "ok", "service": "apex-auto-parts-api",
                                    "products": len(PRODUCTS), "time": now()})
        if path == "/products":
            return self._send(200, {"products": PRODUCTS, "count": len(PRODUCTS)})
        if path == "/orders/track":
            oid = (q.get("orderId", [""])[0]).strip().upper()
            postcode = (q.get("postcode", [""])[0]).strip().upper()
            row = CONN.execute("SELECT * FROM orders WHERE order_id=?", (oid,)).fetchone()
            if row:
                payload = json.loads(row["payload"])
                items = ", ".join(f"{i['name']} x{i['qty']}" for i in payload.get("items", []))
                status, pc = row["status"], row["postcode"]
            elif oid.startswith("APX-") and len(oid) >= 8:
                items, status, pc = "Apex order (demo tracking)", "Out for Delivery with DPD UK", postcode or "MK10 0BA"
            else:
                return self._send(404, {"error": "Order not found. Check the reference (e.g. APX-2026-8419)."})
            return self._send(200, {
                "orderId": oid, "postcode": pc or postcode, "status": status,
                "courier": "DPD UK Next-Day Priority",
                "courierRef": f"1550 8492 {oid[-4:]}",
                "estimatedWindow": "Today between 11:15 and 12:15 (Driver: Liam — Van 14)",
                "itemsSummary": items,
                "events": [
                    {"timestamp": "Today · 07:42", "location": "DPD Local Depot — Northamptonshire",
                     "title": "Loaded onto delivery van for 1-hour timed slot", "completed": True},
                    {"timestamp": "Yesterday · 16:04", "location": "Apex Auto Parts Hub — Milton Keynes",
                     "title": "Picked, torque-verified & handed to DPD", "completed": True},
                    {"timestamp": "Yesterday · 14:22", "location": "Online Checkout",
                     "title": "Order confirmed & allocated from UK stock", "completed": True}]})
        return self._send(404, {"error": f"No route GET {path}"})

    def do_POST(self):
        path, b = self._path(), self._body()
        if path == "/orders":
            if not b.get("items"):
                return self._send(400, {"error": "Your basket is empty."})
            oid = f"APX-2026-{random.randint(1000, 9999)}"
            while CONN.execute("SELECT 1 FROM orders WHERE order_id=?", (oid,)).fetchone():
                oid = f"APX-2026-{random.randint(1000, 9999)}"
            status = "Confirmed — Preparing in Milton Keynes Hub"
            CONN.execute("INSERT INTO orders VALUES (?,?,?,?,?)",
                         (oid, now(), status,
                          (b.get("customer") or {}).get("postcode", ""), json.dumps(b)))
            CONN.commit()
            est = {"workshop-collect": "Ready tomorrow from 08:30 at Milton Keynes Hub",
                   "dpd-saturday": "Guaranteed Saturday 08:00–12:00 via DPD UK"}.get(
                       b.get("deliveryMethod"), "Tomorrow by 13:00 via DPD Next-Day Tracked")
            return self._send(201, {"orderId": oid, "createdAt": now(), "status": status,
                                    "estimatedDelivery": est,
                                    "trackingCourier": "DPD UK Priority Express", "payload": b})
        if path == "/fitment/check":
            plate = re.sub(r"\s+", "", (b.get("regPlate") or "").upper())
            make, model = b.get("make") or "", b.get("model") or ""
            year, engine = b.get("year") or 2020, b.get("engine") or "2.0 TSI / Performance Spec"
            if plate:
                known = PLATES.get(plate)
                if known:
                    make, model, year, engine = known["make"], known["model"], known["year"], known["engine"]
                else:
                    presets = [("BMW", "3 Series (F30/G20)", 2019, "2.0T B48 (258 bhp)"),
                               ("Volkswagen", "Golf GTI / R (Mk7/Mk8)", 2020, "2.0 TSI EA888 (245 bhp)"),
                               ("Audi", "A3 / S3 / RS3 (8V/8Y)", 2021, "2.0 TFSI Quattro (310 bhp)"),
                               ("Ford", "Fiesta ST (Mk8)", 2020, "1.5 EcoBoost 3-Cyl (200 bhp)")]
                    make, model, year, engine = presets[(ord(plate[0]) + ord(plate[-1])) % len(presets)]
            if not make:
                return self._send(400, {"error": "Please enter a UK registration plate or select a vehicle make."})
            compat = [p["id"] for p in PRODUCTS if matches(p, make, model, year)]
            return self._send(200, {"matched": bool(compat),
                                    "vehicleLabel": f"{year} {make} {model}",
                                    "regPlate": f"{plate[:4]} {plate[4:]}" if len(plate) > 4 else plate or None,
                                    "make": make, "model": model, "year": year, "engine": engine,
                                    "compatibleProductIds": compat, "compatibleCount": len(compat)})
        if path == "/newsletter/subscribe":
            email = (b.get("email") or "").strip()
            if "@" not in email or "." not in email:
                return self._send(400, {"error": "Please enter a valid email address."})
            CONN.execute("INSERT OR IGNORE INTO newsletter VALUES (?,?)", (email, now())); CONN.commit()
            return self._send(200, {"message": f"Subscribed {email}. Use code APEX10 at checkout for 10% off your first order."})
        if path == "/contact":
            if not (b.get("name") or "").strip() or "@" not in (b.get("email") or "") or len((b.get("message") or "").strip()) < 10:
                return self._send(400, {"error": "Please complete your name, valid email, and message (at least 10 characters)."})
            ref = f"TKT-{random.randint(10000, 99999)}"
            CONN.execute("INSERT INTO contacts VALUES (?,?,?)", (ref, now(), json.dumps(b))); CONN.commit()
            return self._send(201, {"ticketRef": ref,
                                    "message": "Enquiry received by our Milton Keynes technical desk. Expect a reply within 2 working hours."})
        if path == "/services/book":
            if not (b.get("fullName") or "").strip() or not (b.get("regPlate") or "").strip() or not b.get("preferredDate"):
                return self._send(400, {"error": "Please provide your name, registration plate, and preferred fitting date."})
            ref = f"BAY-{random.randint(2000, 9999)}"
            CONN.execute("INSERT INTO bookings VALUES (?,?,?)", (ref, now(), json.dumps(b))); CONN.commit()
            return self._send(201, {"bookingRef": ref,
                                    "message": f"Provisional bay held at {b.get('hubLocation')} for {b['regPlate'].upper()} on {b['preferredDate']}."})
        if path in ("/auth/register", "/auth/login"):
            email, pw = (b.get("email") or "").strip().lower(), b.get("password") or ""
            if "@" not in email or len(pw) < 6:
                return self._send(400, {"error": "Enter a valid email and password (minimum 6 characters)."})
            row = CONN.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
            if path == "/auth/register":
                if not (b.get("fullName") or "").strip():
                    return self._send(400, {"error": "Provide full name, valid email, and password (minimum 6 characters)."})
                if row:
                    return self._send(409, {"error": "Account already exists — please sign in."})
                salt, uid = secrets.token_hex(16), f"usr-uk-{random.randint(2000, 9999)}"
                tier = "Trade Partner" if "trade" in email else "Enthusiast Member"
                CONN.execute("INSERT INTO users VALUES (?,?,?,?,?,?,?,?)",
                             (uid, email, b["fullName"], salt, hash_pw(pw, salt), tier,
                              (b.get("defaultVehicleReg") or "").upper() or None, now()))
                CONN.commit()
                row = CONN.execute("SELECT * FROM users WHERE email=?", (email,)).fetchone()
            elif not row or not hmac.compare_digest(hash_pw(pw, row["salt"]), row["pw_hash"]):
                return self._send(401, {"error": "Invalid email or password."})
            return self._send(200, {"userId": row["id"], "fullName": row["full_name"],
                                    "email": row["email"], "accountTier": row["tier"],
                                    "defaultVehicleReg": row["vehicle_reg"] or "AB19 XYZ"})
        return self._send(404, {"error": f"No route POST {path}"})

    def log_message(self, fmt, *args):
        sys.stderr.write("%s %s\n" % (self.command, self.path))


if __name__ == "__main__":
    port = int(sys.argv[1]) if len(sys.argv) > 1 else int(os.environ.get("PORT", 4000))
    print(f"Apex API listening on :{port} ({len(PRODUCTS)} products)")
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
