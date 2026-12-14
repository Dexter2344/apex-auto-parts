import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { sendContactMessage } from '../lib/api';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [regPlate, setRegPlate] = useState('');
  const [topic, setTopic] = useState('Fitment & Compatibility Advice');
  const [message, setMessage] = useState('');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState<{ ticketRef: string; message: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const res = await sendContactMessage({ name, email, phone, regPlate, topic, message });
      setSent(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-6 border-b border-[#22252E]">
        <p className="text-sm font-medium text-[#EF4444]">UK Technical Support &amp; Trade Desk</p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F4F5F7] mt-1">Contact Apex Auto Parts</h1>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 space-y-5">
            <h2 className="font-display text-2xl font-bold text-[#F4F5F7]">Direct Channels</h2>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">UK Freephone Parts Desk</p>
                <a href="tel:08000489210" className="font-sku text-base text-[#E2E5EC] hover:text-[#EF4444]">
                  0800 048 9210
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">Technical &amp; Order Email</p>
                <a
                  href="mailto:support@apexautoparts.co.uk"
                  className="text-sm text-[#E2E5EC] hover:text-[#EF4444]"
                >
                  support@apexautoparts.co.uk
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">Warehouse &amp; Trade Counter</p>
                <p className="text-sm text-[#A1A7B4]">Unit 14, Apex Way, Kingston, Milton Keynes MK10 0BA</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white">Opening Hours</p>
                <p className="text-sm text-[#A1A7B4]">Mon–Fri 08:00–18:00 · Sat 08:30–14:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8">
          <h2 className="font-display text-3xl font-bold text-[#F4F5F7] mb-5">Message a Technician</h2>

          {sent ? (
            <div className="bg-[#121B16] border border-[#22C55E]/40 rounded-lg p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#4ADE80] font-semibold">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Ticket {sent.ticketRef} Created</span>
              </div>
              <p className="text-base text-white">{sent.message}</p>
              <button
                type="button"
                onClick={() => {
                  setSent(null);
                  setMessage('');
                }}
                className="text-sm text-[#EF4444] font-semibold hover:underline cursor-pointer"
              >
                Send Another Enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="cnt-name" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="cnt-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Gareth Pritchard"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>

              <div>
                <label htmlFor="cnt-email" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="cnt-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.co.uk"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>

              <div>
                <label htmlFor="cnt-phone" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Phone (Optional)
                </label>
                <input
                  id="cnt-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07700 900111"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku text-white"
                />
              </div>

              <div>
                <label htmlFor="cnt-reg" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Vehicle Reg / VIN (Optional)
                </label>
                <input
                  id="cnt-reg"
                  value={regPlate}
                  onChange={(e) => setRegPlate(e.target.value.toUpperCase())}
                  placeholder="AB19 XYZ"
                  className="w-full h-11 px-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm font-sku uppercase text-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cnt-topic" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Enquiry Topic
                </label>
                <select
                  id="cnt-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-11 px-3 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                >
                  <option>Fitment &amp; Compatibility Advice</option>
                  <option>Existing Order / DPD Tracking</option>
                  <option>Warranty &amp; 30-Day Returns</option>
                  <option>Trade Garage Account Application</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cnt-msg" className="block text-sm text-[#C4C9D4] mb-1.5">
                  Message *
                </label>
                <textarea
                  id="cnt-msg"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us the part SKU, brake disc size, or fault code..."
                  className="w-full p-3.5 rounded-md bg-[#17191E] border border-[#2A2D38] text-sm text-white"
                />
              </div>

              {error && <p className="sm:col-span-2 text-sm text-[#F87171]">{error}</p>}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="venom-cta px-6 py-3 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{busy ? 'Sending...' : 'Send Technical Enquiry'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
