import Image from "next/image";
import React from "react";

const HomeFirstPart = () => {
    const imageNames = ['Left', 'Center', 'Right'];
  return (
    <div className="bg-red-900 sm:hidden">
      <div className="flex ">
      {imageNames.map((name, i) => (
          <div key={i} className="relative w-full h-56 overflow-hidden ">
            <Image
                src={`/images/Dev/${name} Image.png`}
              alt={`Room ${i}`}
              fill
              className="object-cover"
            />
          </div>
        ))}
        
      </div>
    </div>
  );
};

export default HomeFirstPart;
