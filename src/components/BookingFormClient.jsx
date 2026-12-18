'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/kleanKartData';

export default function BookingFormClient() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get('service') || SERVICES[0].navTitle;
  const initialLocation = searchParams.get('location') || 'Kozhikode';
  const initialNotes = searchParams.get('notes') || '';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    district: initialLocation,
    locality: '',
    service: initialService,
    propertySize: '3 BHK Home / Flat',
    date: '',
    timeSlot: 'Morning (8:00 AM)',
    nriUpdate: initialService === 'NRI Home Cleaning',
    notes: initialNotes,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service: searchParams.get('service') || prev.service,
      district: searchParams.get('location') || prev.district,
      notes: searchParams.get('notes') || prev.notes,
    }));
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummaryUrl = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
    `Hi KleanKart, I'd like to book ${form.service} in ${form.district}${
      form.locality ? ` (${form.locality})` : ''
    }.\nProperty: ${form.propertySize}\nPreferred Date: ${form.date || 'Flexible'} (${
      form.timeSlot
    })\nName: ${form.name || 'Customer'}\nPhone: ${form.phone || ''}${
      form.nriUpdate ? '\nNRI Remote WhatsApp Video Proof requested.' : ''
    }${form.notes ? `\nNotes: ${form.notes}` : ''}`
  )}`;

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl p-8 sm:p-10 text-center space-y-5 border border-gray-100 shadow-xl">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[#111827]">
          Booking Request Received!
        </h2>
        <p className="text-sm sm:text-base text-[#6B7280] max-w-xl mx-auto leading-relaxed">
          Thank you, <span className="font-bold text-[#111827]">{form.name}</span>. Our{' '}
          <span className="font-bold text-[#5B46F6]">{form.district}</span> dispatch team will
          confirm your <span className="font-bold">{form.service}</span> slot on{' '}
          <span className="font-bold">{form.phone}</span> within 20 minutes.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={whatsappSummaryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Details on WhatsApp Too</span>
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-sm font-bold text-[#5B46F6] hover:underline px-4 py-3 cursor-pointer"
          >
            Book Another Slot
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl p-6 sm:p-9 border border-gray-100 shadow-[0_20px_50px_rgba(19,21,34,0.06)] space-y-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-[#111827]">Service &amp; Slot Details</h2>
          <p className="text-xs text-[#6B7280]">No advance payment required to lock your slot.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B46F6] bg-[#EEF0FF] px-3.5 py-1.5 rounded-full">
          <ShieldCheck className="w-4 h-4" />
          <span>Navy-Polo Verified Crew</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">Your Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Faisal / Anjali"
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">
            Phone / WhatsApp (India or Gulf) *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98470 XXXXX or +971 50 XXX XXXX"
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">District *</label>
          <select
            value={form.district}
            onChange={(e) => setForm({ ...form, district: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#5B46F6]"
          >
            <option value="Kozhikode">Kozhikode (Calicut)</option>
            <option value="Malappuram">Malappuram (Kondotty / Kottakkal / Manjeri)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">Area / Locality *</label>
          <input
            type="text"
            required
            value={form.locality}
            onChange={(e) => setForm({ ...form, locality: e.target.value })}
            placeholder="e.g., Nadakkavu, Thondayad, Kondotty, Kottakkal"
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">Service Type</label>
          <select
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#5B46F6]"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.navTitle}>
                {s.navTitle} ({s.startingPrice}+)
              </option>
            ))}
            <option value="Apartment Essential">Apartment Essential (₹2,499+)</option>
            <option value="Complete Home & Villa">Complete Home &amp; Villa (₹4,499)</option>
            <option value="NRI Villa & Pre-Return Care">NRI Villa &amp; Pre-Return Care (₹5,999+)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">
            Property Type / Size
          </label>
          <select
            value={form.propertySize}
            onChange={(e) => setForm({ ...form, propertySize: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#5B46F6]"
          >
            <option>1 BHK Apartment / House</option>
            <option>2 BHK Apartment / House</option>
            <option>3 BHK Home / Flat</option>
            <option>4 BHK+ Villa / Independent House</option>
            <option>Bathrooms / Kitchen Only</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">Preferred Date</label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#374151] mb-1.5">Arrival Window</label>
          <select
            value={form.timeSlot}
            onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#5B46F6]"
          >
            <option>Morning (8:00 AM)</option>
            <option>Mid-Morning (10:00 AM)</option>
            <option>Afternoon (1:30 PM)</option>
          </select>
        </div>
      </div>

      <label className="flex items-start gap-2.5 bg-[#F7F8FC] rounded-2xl p-4 border border-gray-100 cursor-pointer">
        <input
          type="checkbox"
          checked={form.nriUpdate}
          onChange={(e) => setForm({ ...form, nriUpdate: e.target.checked })}
          className="mt-0.5 w-4 h-4 accent-[#5B46F6]"
        />
        <span className="text-xs sm:text-sm text-[#111827] font-medium">
          I am booking from abroad (NRI / Gulf return) — please coordinate key handover locally and
          send WhatsApp photo/video proof.
        </span>
      </label>

      <div>
        <label className="block text-xs font-bold text-[#374151] mb-1.5">
          Additional Notes (Number of bathrooms, locked status, etc.)
        </label>
        <textarea
          rows={3}
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
          placeholder="Share number of bathrooms, flight arrival date, or apartment name..."
          className="w-full rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#5B46F6]"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#5B46F6] hover:bg-[#4732E0] text-white font-bold text-sm sm:text-base py-3.5 px-6 rounded-full shadow-md transition-colors cursor-pointer"
        >
          <span>Confirm Cleaning Request</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href={whatsappSummaryUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book via WhatsApp</span>
        </a>
      </div>

      <div className="text-center text-xs text-[#6B7280] pt-1">
        Prefer speaking directly? Call{' '}
        <a href={COMPANY.phoneHref} className="font-bold text-[#5B46F6] underline">
          <Phone className="w-3 h-3 inline mr-1" />
          {COMPANY.phone}
        </a>
      </div>
    </form>
  );
}
