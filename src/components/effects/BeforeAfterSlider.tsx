import { useState } from 'react';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GENERATED_IMAGES } from '../../data/products';

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);

  return (
    <div className="bg-[#121418] border border-[#262933] rounded-lg p-6 sm:p-8 apex-shadow flex flex-col justify-between gap-6">
      <div>
        <p className="text-sm font-medium text-[#EF4444]">Before &amp; After Inspection</p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F5F7] mt-1">
          Worn Factory Rotor vs. Brembo High-Carbon Upgrade
        </h2>
        <p className="text-sm sm:text-base text-[#A1A7B4] mt-2 leading-relaxed">
          Drag the slider to compare heat-scored, corroded OE discs against UV-coated Brembo slotted performance
          rotors. Cuts 60–0 mph wet stopping distance by up to 14 metres.
        </p>
      </div>

      <div className="relative w-full aspect-[4/3] rounded-md overflow-hidden bg-[#14161B] border border-[#272A34] select-none">
        {/* After Layer (Right / Full Background) */}
        <img
          src={GENERATED_IMAGES.brakeKit}
          alt="New Brembo cross-drilled and slotted performance brake rotor and caliper"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Layer (Left Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={GENERATED_IMAGES.wornBrake}
            alt="Heavily rusted, grooved worn brake disc rotor and cracked pad"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Contrast Labels */}
        <div className="pointer-events-none absolute top-3 left-3 px-3 py-1.5 rounded bg-[#0B0C0E]/90 border border-[#2F3340] text-sm font-medium text-[#F4F5F7]">
          Before · Corroded &amp; Scored (48m stop)
        </div>
        <div className="pointer-events-none absolute top-3 right-3 px-3 py-1.5 rounded bg-[#DC2626]/95 text-sm font-semibold text-white">
          After · Brembo UV-Coated (34m stop)
        </div>

        {/* Vertical Divider Line + Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.9)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#DC2626] border-2 border-white text-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible Range Scrubber */}
        <label htmlFor="before-after-range" className="sr-only">
          Compare worn brake disc versus new Brembo brake kit
        </label>
        <input
          id="before-after-range"
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#232630]">
        <div className="text-sm text-[#A1A7B4]">
          Includes 2-year anti-warp warranty · Same-day dispatch before 4pm
        </div>
        <Link
          to="/shop?category=brakes"
          className="venom-cta px-5 py-2.5 rounded-md bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <span>Shop Brake Upgrades</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
