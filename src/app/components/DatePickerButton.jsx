"use client";

import { useEffect, useRef, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { isBefore, startOfDay } from "date-fns";

const DatePickerButton = ({ label, date, setDate, compareDate, role }) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDateSelect = (selectedDate) => {
    const today = startOfDay(new Date());
    if (!selectedDate) return;

    const selected = startOfDay(selectedDate);

    if (isBefore(selected, today)) {
      setError("You can't select a past date.");
      return;
    }

    if (role === "checkout" && compareDate && isBefore(selected, startOfDay(compareDate))) {
      setError("Checkout must be after check-in.");
      return;
    }

    setError("");
    setDate(selectedDate);
    setOpen(false);
  };

  const getMinSelectableDate = () => {
    if (role === "checkout" && compareDate) {
      const nextDay = new Date(compareDate);
      nextDay.setDate(compareDate.getDate() + 1);
      return nextDay;
    }
    return new Date(); // for checkin
  };

  return (
    <div className="relative " ref={wrapperRef}>
      <button
        onClick={() => setOpen(!open)}
        className="text-[#3D5376] flex   flex-col items-center "
      >
        <p className="text-[10px] lg:text-lg text-[#536988] uppercase">{label}</p>
        <div className="flex flex-col items-center -space-y-1 mt-2">
          <p className="text-5xl lg:text-6xl font-bold">{date?.getDate()}</p>
          <i className="text-2xl text-[#536988] font-extralight">
            {date?.toLocaleString("default", { month: "short" })}
          </i>
        </div>
      </button>

      {open && (
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          className="absolute top-28 z-[1000] rounded-md border shadow-sm"
          captionLayout="dropdown"
          fromDate={getMinSelectableDate()}
        />
      )}
    </div>
  );
};

export default DatePickerButton;
