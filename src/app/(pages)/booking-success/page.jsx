"use client";

import Link from "next/link";

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#dff3ff] via-white to-[#dff3ff] flex items-center justify-center px-4">
      <div className="max-w-lg w-full bg-white/80 backdrop-blur rounded-3xl border border-[#d6ecfa] shadow p-10 text-center">
        <h1 className="text-2xl tracking-[0.15em] text-gray-800 mb-3">REQUEST SENT</h1>
        <p className="text-gray-600 mb-8">Thanks! We have received your booking request. We will contact you shortly.</p>
        <Link href="/" className="inline-block rounded-full bg-gradient-to-b from-[#bfe5ff] to-[#a8d9ff] text-sky-900 font-semibold py-3 px-6 shadow">
          Go back to Home
        </Link>
      </div>
    </div>
  );
}


