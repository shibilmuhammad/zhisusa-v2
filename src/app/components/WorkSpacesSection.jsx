import React, { useState } from "react";
import Image from "next/image";
import {
  Wifi,
  Printer,
  Projector,
  Coffee,
  VolumeX,
  ThermometerSnowflake,
  Armchair,
  Headphones,
  ClipboardList,
  Tv2,
  Globe2,
  CupSoda,
} from "lucide-react";

const FEATURES = [
  {
    title: "Private Office",
    icon: "/images/Dev/Work Icon.png", // Replace with your icon path
    photo: "/images/Dev/Left Image.png",
    features: [
      { icon: "wifi", text: "Fast Wi‑Fi" },
      { icon: "armchair", text: "Ergonomic Furniture" },
      { icon: "coffee", text: "Coffee/Tea Station" },
      { icon: "mute", text: "Noise Isolated" },
      { icon: "ac", text: "Air Conditioned" },
    ],
  },
  {
    title: "Co-Working Spaces",
    icon: "/images/Dev/Leisure Icon.png", // Replace with your icon path
    photo: "/images/Dev/Center Image.png",
    features: [
      { icon: "printer", text: "Printer Facility" },
      { icon: "headphones", text: "Focus Pods" },
      { icon: "coffee", text: "Coffee/Tea Station" },
      { icon: "clipboard", text: "Community Board" },
      { icon: "ac", text: "Air Conditioned" },
    ],
  },
  {
    title: "Conference Rooms",
    icon: "/images/Dev/Right Split_logo.png", // Replace with your icon path
    photo: "/images/Dev/Right Image.png",
    features: [
      { icon: "tv", text: "Conference Table" },
      { icon: "projector", text: "Projector" },
      { icon: "globe", text: "Wired/Wireless Internet" },
      { icon: "drink", text: "Refreshments" },
      { icon: "video", text: "Video Conferencing" },
    ],
  },
];

const SPACES = [
  { value: "conference", label: "Conference Room" },
  { value: "private", label: "Private Office" },
  { value: "coworking", label: "Co-Working Space" },
];

const STAYS = [
  { value: "villa", label: "Private Villa" },
  { value: "cottage", label: "Cottage" },
  { value: "room", label: "Room" },
];

export default function WorkSpacesSection() {
  // State for Day Pass
  const [dayPass, setDayPass] = useState({
    date: "",
    members: 1,
    space: "conference",
    checkin: "09:00",
    checkout: "17:00",
  });

  // State for Stay & Work
  const [stayWork, setStayWork] = useState({
    checkin: "",
    stay: "villa",
    members: 1,
    space: "conference",
    checkout: "",
  });

  return (
    <section className="w-full bg-gradient-to-r from-[#dff3ff] via-white to-[#dff3ff] py-12 px-0 md:px-0">
      {/* Three column section: gradient header -> photo -> features */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 mb-16">
        {FEATURES.map((col) => (
          <div key={col.title} className="flex flex-col border-y md:border-y-0 md:border-x border-[#d6ecfa]">
            {/* Gradient header */}
            <div className="bg-gradient-to-b from-white to-[#eaf6fd] text-center py-5">
              <p className="text-sm tracking-[0.15em] text-gray-700">{col.title.toUpperCase()}</p>
            </div>
            {/* Image */}
            <div className="relative w-full h-56 md:h-64">
              <Image
                src={col.photo}
                alt={col.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={false}
              />
            </div>
            {/* Features */}
            <div className="px-6 py-10">
              <ul className="grid grid-cols-1 gap-8">
                {col.features.map((f, i) => (
                  <li key={i} className="flex flex-col items-center text-center text-gray-700">
                    {getIcon(f.icon)}
                    <span className="mt-2 text-base md:text-lg">{f.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Section */}
      {/* Booking Container with clear separation */}
      <div className="max-w-5xl mx-auto bg-white/70 backdrop-blur rounded-3xl shadow-lg p-6 md:p-8 border border-[#d6ecfa]">
        {/* Day Pass */}
        <div className="mb-10">
          <div className="flex items-baseline gap-3 mb-4 px-2">
            <h4 className="text-2xl tracking-[0.15em] text-gray-800">DAY PASS</h4>
            <span className="text-sm text-gray-500">9am - 6pm</span>
          </div>
          <form className="grid grid-cols-2 md:grid-cols-6 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">DATE</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="date"
                  className="w-full bg-transparent outline-none"
                value={dayPass.date}
                onChange={e => setDayPass({ ...dayPass, date: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">MEMBERS</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="number"
                  min={1}
                  className="w-full bg-transparent outline-none text-center"
                  value={dayPass.members}
                  onChange={e => setDayPass({ ...dayPass, members: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">SPACE</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <select
                  className="w-full bg-transparent outline-none"
                  value={dayPass.space}
                  onChange={e => setDayPass({ ...dayPass, space: e.target.value })}
                >
                  {SPACES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>

              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">CHECK - IN</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="time"
                  className="w-full bg-transparent outline-none"
                  value={dayPass.checkin}
                  onChange={e => setDayPass({ ...dayPass, checkin: e.target.value })}
                  min="09:00"
                  max="18:00"
                />

              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">CHECK - OUT</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="time"
                  className="w-full bg-transparent outline-none"
                  value={dayPass.checkout}
                  onChange={e => setDayPass({ ...dayPass, checkout: e.target.value })}
                  min="09:00"
                  max="18:00"
                />

              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => handleDayPassProceed(dayPass)}
                className="w-full rounded-full bg-gradient-to-b from-[#bfe5ff] to-[#a8d9ff] text-sky-900 font-semibold py-2 shadow"
              >
                PROCEED
              </button>
            </div>
          </form>
        </div>

        {/* Divider between sections */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#cfe7ff] to-transparent mb-8"></div>

        {/* Stay & Work */}
        <div>
          <h4 className="text-2xl tracking-[0.15em] text-gray-800 mb-4">STAY & WORK</h4>
          <form className="grid grid-cols-2 md:grid-cols-6 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">CHECK - IN</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="date"
                  className="w-full bg-transparent outline-none"
                  value={stayWork.checkin}
                  onChange={e => setStayWork({ ...stayWork, checkin: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">STAY</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <select
                  className="w-full bg-transparent outline-none"
                  value={stayWork.stay}
                  onChange={e => setStayWork({ ...stayWork, stay: e.target.value })}
                >
                  {STAYS.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>

              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">MEMBERS</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="number"
                  min={1}
                  className="w-full bg-transparent outline-none text-center"
                  value={stayWork.members}
                  onChange={e => setStayWork({ ...stayWork, members: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">SPACE</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <select
                  className="w-full bg-transparent outline-none"
                  value={stayWork.space}
                  onChange={e => setStayWork({ ...stayWork, space: e.target.value })}
                >
                  {SPACES.map(s => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>

              </div>
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-gray-600 mb-1">CHECK - OUT</label>
              <div className="relative w-full rounded-2xl px-4 py-3 bg-gradient-to-b from-[#e8f5ff] to-[#d6ecff] text-gray-800 shadow-inner border border-[#cfe7ff]">
                <input
                  type="date"
                  className="w-full bg-transparent outline-none"
                  value={stayWork.checkout}
                  onChange={e => setStayWork({ ...stayWork, checkout: e.target.value })}
                />
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => handleStayWorkProceed(stayWork)}
                className="w-full rounded-full bg-gradient-to-b from-[#bfe5ff] to-[#a8d9ff] text-sky-900 font-semibold py-2 shadow"
              >
                PROCEED
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

// Helpers
function getIcon(key) {
  const common = "text-sky-600";
  const size = 36;
  switch (key) {
    case "wifi":
      return <Wifi size={size} className={common} />;
    case "printer":
      return <Printer size={size} className={common} />;
    case "projector":
      return <Projector size={size} className={common} />;
    case "coffee":
      return <Coffee size={size} className={common} />;
    case "mute":
      return <VolumeX size={size} className={common} />;
    case "ac":
      return <ThermometerSnowflake size={size} className={common} />;
    case "armchair":
      return <Armchair size={size} className={common} />;
    case "headphones":
      return <Headphones size={size} className={common} />;
    case "clipboard":
      return <ClipboardList size={size} className={common} />;
    case "tv":
      return <Tv2 size={size} className={common} />;
    case "globe":
      return <Globe2 size={size} className={common} />;
    case "drink":
      return <CupSoda size={size} className={common} />;
    case "video":
      return <Tv2 size={size} className={common} />;
    default:
      return <Wifi size={size} className={common} />;
  }
}

async function submitBooking(page, type, payload) {
  try {
    const res = await fetch("/api/send-booking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ page, type, payload }),
    });
    if (!res.ok) throw new Error("Failed to send booking");
    alert("Booking request sent!");
  } catch (e) {
    alert("Failed to send booking. Please try again.");
    console.error(e);
  }
}

function redirectToConfirm(data) {
  try {
    const encoded = encodeURIComponent(JSON.stringify(data));
    if (typeof window !== "undefined") {
      localStorage.setItem("pendingBooking", JSON.stringify(data));
      window.location.href = `/confirm-booking?data=${encoded}`;
    }
  } catch (e) {
    console.error(e);
  }
}

function handleDayPassProceed(values) {
  if (!values?.date) {
    alert("Please select a date for Day Pass");
    return;
  }
  if (!values?.checkin || !values?.checkout) {
    alert("Please select check-in and check-out times");
    return;
  }
  redirectToConfirm({ page: "work", type: "day-pass", payload: values });
}

function handleStayWorkProceed(values) {
  if (!values?.checkin) {
    alert("Please select a check-in date");
    return;
  }
  if (!values?.checkout) {
    alert("Please select a check-out date");
    return;
  }
  redirectToConfirm({ page: "work", type: "stay-work", payload: values });
}

// Inline style utilities with tailwind classes via CSS-in-JS string for reference
// (kept here to document the visual system used for tiles)
/*
tile-card: rounded 18px, gradient fill, inner shadow, border, with optional caret
tile-field: reset default inputs to look clean inside tile-card
*/