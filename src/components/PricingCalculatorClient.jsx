'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator } from 'lucide-react';
import { ROUTES } from '../data/kleanKartData';

const BHK_BASE = {
  '1 BHK Flat / Home': 2499,
  '2 BHK Flat / Home': 3299,
  '3 BHK Flat / House': 4499,
  '4 BHK+ Villa': 5999,
};

export default function PricingCalculatorClient() {
  const [bhk, setBhk] = useState('3 BHK Flat / House');
  const [extraBath, setExtraBath] = useState(0);
  const [includeChimney, setIncludeChimney] = useState(true);
  const [includeSofa, setIncludeSofa] = useState(false);
  const [isNriLocked, setIsNriLocked] = useState(false);

  const estimatedTotal =
    BHK_BASE[bhk] +
    extraBath * 499 +
    (includeChimney ? 500 : 0) +
    (includeSofa ? 799 : 0) +
    (isNriLocked ? 700 : 0);

  const serviceParam = isNriLocked ? 'NRI Home Cleaning' : 'House Cleaning';
  const notesParam = `Estimated via calculator: ${bhk}, +${extraBath} extra bath(s), Chimney: ${
    includeChimney ? 'Yes' : 'No'
  }, Sofa: ${includeSofa ? 'Yes' : 'No'} (~₹${estimatedTotal.toLocaleString('en-IN')})`;

  return (
    <div className="bg-[#131522] text-white rounded-3xl p-7 sm:p-8 space-y-5 shadow-xl border border-white/10">
      <div className="flex items-center gap-2 text-[#8B7BFF] text-xs font-bold uppercase tracking-[0.1em]">
        <Calculator className="w-4 h-4" />
        <span>Instant Estimate Calculator</span>
      </div>
      <h2 className="text-xl sm:text-2xl font-bold">Estimate Your Cleaning Cost</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">
            Home / Villa Size
          </label>
          <select
            value={bhk}
            onChange={(e) => setBhk(e.target.value)}
            className="w-full rounded-xl bg-[#1C1F30] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#5B46F6]"
          >
            {Object.keys(BHK_BASE).map((k) => (
              <option key={k} value={k}>
                {k} (Base ₹{BHK_BASE[k].toLocaleString('en-IN')})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-white/75 mb-1.5">
            Additional Bathrooms Beyond Package ({extraBath})
          </label>
          <input
            type="range"
            min={0}
            max={4}
            value={extraBath}
            onChange={(e) => setExtraBath(Number(e.target.value))}
            className="w-full accent-[#5B46F6]"
          />
        </div>

        <div className="space-y-2.5 pt-1 text-sm">
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={includeChimney}
              onChange={(e) => setIncludeChimney(e.target.checked)}
              className="rounded accent-[#5B46F6] w-4 h-4"
            />
            <span>Kitchen Chimney Deep Degreasing (+₹500)</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSofa}
              onChange={(e) => setIncludeSofa(e.target.checked)}
              className="rounded accent-[#5B46F6] w-4 h-4"
            />
            <span>Sofa / Mattress Extraction (+₹799)</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={isNriLocked}
              onChange={(e) => setIsNriLocked(e.target.checked)}
              className="rounded accent-[#5B46F6] w-4 h-4"
            />
            <span>Locked NRI Villa Heavy Dust &amp; Video Proof (+₹700)</span>
          </label>
        </div>
      </div>

      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-white/65">Estimated Total</div>
          <div className="text-3xl font-display font-bold text-[#8B7BFF]">
            ₹{estimatedTotal.toLocaleString('en-IN')}
          </div>
        </div>
        <Link
          href={`${ROUTES.BOOK}?service=${encodeURIComponent(
            serviceParam
          )}&notes=${encodeURIComponent(notesParam)}`}
          className="inline-flex items-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
        >
          <span>Book This Estimate</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
