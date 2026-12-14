import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#08090B] border-t border-[#22252E] text-[#A1A7B4]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#1E212A]">
          <div className="space-y-4">
            <Link to="/" className="font-display text-2xl font-extrabold text-[#F4F5F7] inline-flex items-center gap-2">
              <span className="inline-block w-2.5 h-6 bg-[#DC2626] rounded-[2px]" aria-hidden="true" />
              <span>APEX AUTO PARTS</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#A1A7B4]">
              UK specialist supplier of genuine OEM and motorsport performance car parts. Dispatched daily from our
              42,000 sq ft Milton Keynes logistics hub.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:08000489210" className="flex items-center gap-2.5 text-[#E4E6EB] hover:text-[#EF4444]">
                <Phone className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span className="font-sku">0800 048 9210</span>
              </a>
              <a
                href="mailto:support@apexautoparts.co.uk"
                className="flex items-center gap-2.5 text-[#E4E6EB] hover:text-[#EF4444]"
              >
                <Mail className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>support@apexautoparts.co.uk</span>
              </a>
              <div className="flex items-start gap-2.5 text-[#A1A7B4]">
                <MapPin className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Unit 14, Apex Way, Kingston, Milton Keynes MK10 0BA</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F4F5F7] mb-4">Parts &amp; Fitment</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Full Parts Catalogue
                </Link>
              </li>
              <li>
                <Link to="/fitment" className="hover:text-white transition-colors">
                  UK Reg-Plate Fitment Checker
                </Link>
              </li>
              <li>
                <Link to="/shop?category=brakes" className="hover:text-white transition-colors">
                  Brakes &amp; Big Brake Kits
                </Link>
              </li>
              <li>
                <Link to="/shop?category=suspension" className="hover:text-white transition-colors">
                  Bilstein &amp; Coilover Suspension
                </Link>
              </li>
              <li>
                <Link to="/brands" className="hover:text-white transition-colors">
                  Authorised Partner Brands
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F4F5F7] mb-4">Workshop &amp; Support</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Workshop Fitting &amp; Alignment
                </Link>
              </li>
              <li>
                <Link to="/track-order" className="hover:text-white transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Delivery, Returns &amp; FAQ
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Apex Auto Parts
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Technical Desk
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#F4F5F7] mb-4">Dispatch &amp; Payment</h3>
            <p className="text-sm text-[#A1A7B4] mb-4 leading-relaxed">
              Order by <span className="font-semibold text-[#F4F5F7]">4:00pm Mon–Fri</span> for DPD Next-Day UK delivery.
              Free shipping over £75.
            </p>
            <div className="flex flex-wrap gap-2 text-sm font-sku text-[#E4E6EB]" aria-label="Accepted payment methods">
              {['VISA', 'MASTERCARD', 'AMEX', 'APPLE PAY', 'KLARNA'].map((pm) => (
                <span
                  key={pm}
                  className="px-2.5 py-1.5 rounded bg-[#14161B] border border-[#262933] text-sm whitespace-nowrap"
                >
                  {pm}
                </span>
              ))}
            </div>
            <p className="text-sm text-[#A1A7B4] mt-4">
              Account &amp; Saved Garage:{' '}
              <Link to="/account" className="text-[#EF4444] hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#8E95A3]">
          <p>© {new Date().getFullYear()} Apex Auto Parts UK Ltd. VAT Reg GB 384 9102 44. All prices include 20% VAT.</p>
          <p>Concept by Dexter Digitals</p>
        </div>
      </div>
    </footer>
  );
}
