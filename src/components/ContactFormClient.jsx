'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ROUTES } from '../data/kleanKartData';

export default function ContactFormClient() {
  const [sent, setSent] = useState(false);
  const [msg, setMsg] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  if (sent) {
    return (
      <div className="py-12 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h2 className="text-2xl font-bold text-[#111827]">Message Received!</h2>
        <p className="text-sm text-[#6B7280] max-w-md mx-auto">
          Thanks, {msg.name}. Our coordinator will call or WhatsApp you shortly on{' '}
          <span className="font-bold text-[#111827]">{msg.phone}</span>.
        </p>
        <Link
          href={ROUTES.BOOK}
          className="inline-flex items-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-bold text-sm px-6 py-3 rounded-full transition-colors"
        >
          <span>Go to Full Booking Form</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold text-[#111827]">Send a Quick Inquiry</h2>
      <p className="text-sm text-[#6B7280]">
        Ask about custom villa square-footage quotes, recurring NRI upkeep, or same-week slots.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">Name *</label>
          <input
            type="text"
            required
            value={msg.name}
            onChange={(e) => setMsg({ ...msg, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={msg.phone}
            onChange={(e) => setMsg({ ...msg, phone: e.target.value })}
            placeholder="+91 or Gulf number"
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-[#374151] mb-1.5">Message *</label>
        <textarea
          rows={4}
          required
          value={msg.message}
          onChange={(e) => setMsg({ ...msg, message: e.target.value })}
          placeholder="Tell us your location (Kozhikode / Kondotty / Kottakkal / Malappuram) and what needs cleaning..."
          className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
        />
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-bold text-sm px-7 py-3.5 rounded-full transition-colors cursor-pointer"
      >
        <span>Send Message</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
