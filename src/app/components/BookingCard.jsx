"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import DatePickerButton from "./DatePickerButton";
import AccommodationSelector from "./AccommodationSelector";

const BookingCard = () => {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [accommodation, setAccommodation] = useState("cottages"); // default

  const handleCheckInChange = (newDate) => {
    setCheckIn(newDate);
    if (checkOut <= newDate) {
      const nextDay = new Date(newDate);
      nextDay.setDate(newDate.getDate() + 1);
      setCheckOut(nextDay);
    }
  };

  const handleCheckAvailability = async () => {
    const payload = {
      checkIn,
      checkOut,
      accommodation,
    };
    // Redirect to confirm page with payload
    const data = { page: "leisure", type: "availability", payload };
    localStorage.setItem("pendingBooking", JSON.stringify(data));
    const encoded = encodeURIComponent(JSON.stringify(data));
    window.location.href = `/confirm-booking?data=${encoded}`;
  };

  return (
    <div className="px-4 flex justify-center">
      <div className="w-full lg:w-1/2 lg:h-40 flex justify-between h-32 bg-gradient-to-b from-white to-[#96BDD5] px-4 py-2 rounded-2xl drop-shadow-[0_1px_1px_rgba(0,0,0,0.50)] relative z-50">

        {/* ✅ Check-In */}
        <div className="w-1/4 flex justify-center items-center  border-r-[#666666] border-r-[.5px] "> 
          <DatePickerButton
            label="Check-In"
            date={checkIn}
            setDate={handleCheckInChange}
            role="checkin"
          />
        </div>
        
        <div className="w-1/4 flex justify-center items-center border-r-[#666666] border-r-[.5px] "> 
          <DatePickerButton
            label="Check-Out"
            date={checkOut}
            setDate={setCheckOut}
            role="checkout"
            compareDate={checkIn}
          />
        </div>

        {/* ✅ Check-Out */}
       

        {/* 🏡 Accommodation dropdown */}

        <div className="w-1/4 flex justify-center items-center  border-r-[#666666] border-r-[.5px] px-2"> 
          <AccommodationSelector
            selected={accommodation}
            setSelected={setAccommodation}
          />
        </div>
      

        {/* CTA */}
        <button
          onClick={handleCheckAvailability}
          className="text-[#3D5376] flex w-1/4  flex-col items-center justify-center"
        >
          <p className="text-[10px] lg:text-lg text-center uppercase">
            check <br /> availability
          </p>
        </button>
      </div>
    </div>
  );
};

export default BookingCard;
