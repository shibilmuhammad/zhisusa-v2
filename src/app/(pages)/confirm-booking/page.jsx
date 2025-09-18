"use client";

import { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";

export default function ConfirmBookingPage() {
  const [payload, setPayload] = useState(null);
  const [contact, setContact] = useState({ name: "", email: "", phone: "", notes: "" });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  useEffect(() => {
    // Try reading from query or localStorage
    try {
      const url = new URL(window.location.href);
      const raw = url.searchParams.get("data") || localStorage.getItem("pendingBooking");
      if (raw) {
        setPayload(JSON.parse(decodeURIComponent(raw)));
      }
    } catch {}
  }, []);

  const summary = useMemo(() => {
    if (!payload) return [];
    const entries = Object.entries(payload.payload || {});
    return entries
      .filter(([k]) => k !== "activities")
      .map(([k, v]) => {
      let value = v;
      if (typeof v === "string" && /T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(v)) {
        try { value = format(new Date(v), "dd MMM yyyy"); } catch {}
      }
      return { key: k, value: typeof value === "object" ? JSON.stringify(value) : String(value) };
    });
  }, [payload]);

  const activities = useMemo(() => {
    const list = payload?.payload?.activities;
    if (!Array.isArray(list)) return [];
    return list.map((a) => ({
      date: (() => { try { return format(new Date(a.date), "dd MMM yyyy"); } catch { return a.date; } })(),
      item: a.item,
      members: a.members,
      timeIn: a.timeIn,
      timeOut: a.timeOut,
    }));
  }, [payload]);

  const handleSend = async () => {
    const newErrors = {};
    if (!contact.email) newErrors.email = "Email is required";
    if (!contact.phone) newErrors.phone = "Phone is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;
    if (!payload) return;
    setSending(true);
    try {
      const res = await fetch("/api/send-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, contact, replyTo: contact.email }),
      });
      if (!res.ok) throw new Error("Failed to send");
      localStorage.removeItem("pendingBooking");
      window.location.href = "/booking-success";
    } catch (e) {
      alert("Failed to send booking. Please try again.");
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-[#dff3ff] via-white to-[#dff3ff] py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white/70 backdrop-blur rounded-3xl shadow p-6 md:p-10 border border-[#d6ecfa]">
        <h1 className="text-2xl tracking-[0.15em] text-gray-800 mb-6">CONFIRM BOOKING</h1>
        {!payload ? (
          <p className="text-gray-600">No booking data found. Go back and select your options.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-sm font-semibold text-gray-700 mb-3">SUMMARY</h2>
              <div className="space-y-2">
                {summary.map((row) => (
                  <div key={row.key} className="flex justify-between text-sm text-gray-700">
                    <span className="capitalize">{row.key.replace(/_/g, " ")}</span>
                    <span className="ml-4 text-gray-900">{row.value}</span>
                  </div>
                ))}
              </div>

              {activities.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">ACTIVITIES</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border border-[#d6ecfa]">
                      <thead className="bg-blue-50">
                        <tr>
                          <th className="text-left px-3 py-2 border border-[#d6ecfa]">Date</th>
                          <th className="text-left px-3 py-2 border border-[#d6ecfa]">Item</th>
                          <th className="text-left px-3 py-2 border border-[#d6ecfa]">Members</th>
                          <th className="text-left px-3 py-2 border border-[#d6ecfa]">In</th>
                          <th className="text-left px-3 py-2 border border-[#d6ecfa]">Out</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activities.map((a, i) => (
                          <tr key={i} className="odd:bg-white even:bg-blue-50/40">
                            <td className="px-3 py-2 border border-[#d6ecfa]">{a.date}</td>
                            <td className="px-3 py-2 border border-[#d6ecfa]">{a.item}</td>
                            <td className="px-3 py-2 border border-[#d6ecfa]">{a.members}</td>
                            <td className="px-3 py-2 border border-[#d6ecfa]">{a.timeIn}</td>
                            <td className="px-3 py-2 border border-[#d6ecfa]">{a.timeOut}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
            <div>
              <h2 className="text-sm font-semibold text-gray-700 mb-3">CONTACT INFO</h2>
              <div className="space-y-3">
                <input className="w-full rounded-xl border border-[#cfe7ff] px-4 py-3" placeholder="Full name" value={contact.name} onChange={e=>setContact({ ...contact, name: e.target.value })} />
                <div>
                  <input className="w-full rounded-xl border border-[#cfe7ff] px-4 py-3" placeholder="Email (required)" type="email" value={contact.email} onChange={e=>setContact({ ...contact, email: e.target.value })} />
                  {errors.email && <p className="text-red-600 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <input className="w-full rounded-xl border border-[#cfe7ff] px-4 py-3" placeholder="Phone (required)" value={contact.phone} onChange={e=>setContact({ ...contact, phone: e.target.value })} />
                  {errors.phone && <p className="text-red-600 text-xs mt-1">{errors.phone}</p>}
                </div>
                <textarea className="w-full rounded-xl border border-[#cfe7ff] px-4 py-3" rows={4} placeholder="Notes or special requests" value={contact.notes} onChange={e=>setContact({ ...contact, notes: e.target.value })} />
                <button disabled={sending} onClick={handleSend} className="w-full rounded-full bg-gradient-to-b from-[#bfe5ff] to-[#a8d9ff] text-sky-900 font-semibold py-3 shadow disabled:opacity-50">
                  {sending ? "Sending..." : "CONFIRM & SEND"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


