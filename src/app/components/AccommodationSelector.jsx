"use client";

import { useEffect, useRef, useState } from "react";
import { House, TentTree, Building2 } from "lucide-react"; // icons for each type
import { ChevronDown } from "lucide-react";

const accommodations = [
  { label: "Cottages", value: "cottages", icon: House },
  { label: "Villas", value: "villas", icon: Building2 },
  { label: "Tents", value: "tents", icon: TentTree },
];


const AccommodationSelector = ({ selected, setSelected }) => {
  const [open, setOpen] = useState(false);

  const ActiveIcon = accommodations.find((a) => a.value === selected)?.icon || House;

  const wrapperRef = useRef(null);
  useEffect(() => {
      const handleClickOutside = (event) => {
        if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
          setOpen(false);
        }
      };
  
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);
    
  return (
    <div className="relative " ref={wrapperRef}>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="text-[#3D5376] flex flex-col items-center  "
      >
        <p className="text-[10px] lg:text-lg text-[#536988]">TYPE</p>
        <div className="flex flex-col items-center -space-y-2 mt-2">
          <ActiveIcon className="size-10 mb-[.2px] font-bold stroke-1" />
          <p className="text-base lg:text-lg font-medium text-[#536988] capitalize">{selected}</p>
          <ChevronDown size={28} strokeWidth={1} />
        </div>
      </button>

      {open && (
        <div className="absolute top-28 left-1/2 -translate-x-1/2 z-50 bg-white border rounded-md shadow-lg py-2 w-36">
          {accommodations.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.value}
                onClick={() => {
                  setSelected(option.value);
                  setOpen(false);
                }}
                className="w-full px-4 py-2 flex items-center gap-2 text-sm hover:bg-gray-100"
              >
                <Icon className="size-4" />
                {option.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AccommodationSelector;
