import React from "react";

const TriangleTile = ({ icon, label, orientation, className = "" }) => {
  const isInverted = orientation === "down";

  return (
    <div
      className={`relative w-[130px] h-[110px] ${
        isInverted
          ? "clip-triangle-inverted from-white to-[#D0EFFF]"
          : "clip-triangle from-[#D0EFFF] to-white"
      } bg-gradient-to-l ${className}`}
    >
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center ${
          isInverted ? "-translate-y-3" : "translate-y-2"
        }`}
      >
        {isInverted ? (
          <>
            <p className="text-xs font-medium text-[#233F6D] mb-1">{label}</p>
            <div className="w-8 h-8 flex items-center justify-center rounded-full border p-2 border-[#233F6D] text-[#233F6D] bg-white/50 backdrop-blur-sm">
              {icon}
            </div>
          </>
        ) : (
          <>
            <div className="w-8 h-8 flex items-center justify-center rounded-full border p-2 border-[#233F6D] text-[#233F6D] mb-1 bg-white/50 backdrop-blur-sm">
              {icon}
            </div>
            <p className="text-xs font-medium text-[#233F6D]">{label}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default TriangleTile;
