import { Users, Activity, Info, Contact, Star, Sailboat, ShowerHead, BookMarked, House, Utensils, FileQuestionMark, Images, UtensilsCrossed, Tent, HouseWifi, Coffee, TentTree } from 'lucide-react';
import React from 'react';
import TriangleTile from './TriangleTile';

const navItems = [
  { icon: <Users size={20} />, label: 'About Us' },
  { icon: <Activity size={20} />, label: 'Activities' },
  { icon: <Info size={20} />, label: 'Information' },
  { icon: <Contact size={20} />, label: 'Contact' },
  { icon: <Star size={20} />, label: 'Highlights' },
];

const TriangleRow = () => (
  <div className="relative w-full flex justify-center items-center overflow-hidden">
    {/* Left Half Triangle */}
    <div className="w-0 h-0 border-t-[60px] border-t-transparent border-b-[60px] border-b-transparent border-r-[35px] border-r-[#C1EBFF] opacity-50" />

    {/* Full Triangles */}
    {navItems.map((item, i) => (
      <div
        key={i}
        className="relative w-0 h-0 border-l-[35px] border-l-transparent border-r-[35px] border-r-transparent border-b-[60px] border-b-[#C1EBFF] mx-[-2px] flex justify-center items-center"
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-[40%] text-center text-xs text-[#333] font-medium pointer-events-none">
          <div className="flex justify-center mb-1">{item.icon}</div>
          {item.label}
        </div>
      </div>
    ))}

    {/* Right Half Triangle */}
    <div className="w-0 h-0 border-t-[60px] border-t-transparent border-b-[60px] border-b-transparent border-l-[35px] border-l-[#C1EBFF] opacity-50" />
  </div>
);

const QuickLinks = () => {
  return (
    <div className="bg-white">

        

      <div className="h-20 flex justify-center items-center bg-[radial-gradient(circle,_white_0%,_#C1EBFF_100%)] border-b-2 border-b-[#71838D]">
        <h1
          className="text-5xl font-extralight tracking-widest text-[#666666]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          QUICK LINKS
        </h1>
      </div>

      {/* Triangle Rows */}
      <div className=" bg-[radial-gradient(circle,_white_0%,_#7CB2D2_100%)]  ">
        <div className='flex justify-center '>
          <TriangleTile icon={<Users size={24} />} label="About Us" orientation="up" />
          <TriangleTile icon={<Sailboat  size={24} />} label="Activities" orientation="down" className="-ml-[65px]" />
          <TriangleTile icon={<ShowerHead size={24} />} label="Amenities" orientation="up" className="-ml-[65px]" />
          <TriangleTile icon={<BookMarked size={24} />} label="Availability" orientation="down" className="-ml-[65px]" />
          <TriangleTile icon={<Contact size={24} />} label="Contact Us" orientation="up" className="-ml-[65px]" />
        </div>

        <div className='flex justify-center '>
          <TriangleTile icon={<House size={24} />} label="Cottages" orientation="down" />
          <TriangleTile icon={<Utensils  size={24} />} label="Events" orientation="up" className="-ml-[65px]" />
          <TriangleTile icon={<FileQuestionMark size={24} />} label="FAQ" orientation="down" className="-ml-[65px]" />
          <TriangleTile icon={<Images size={24} />} label="Gallery" orientation="up" className="-ml-[65px]" />
          <TriangleTile icon={<UtensilsCrossed size={24} />} label=" Gastronomy" orientation="down" className="-ml-[65px]" />
        </div>

        <div className='flex justify-center '>
          <TriangleTile icon={<Info size={24} />} label="General Info" orientation="up" />
          <TriangleTile icon={<Sailboat  size={24} />} label="Tents" orientation="down" className="-ml-[65px]" />
          <TriangleTile icon={<TentTree  size={24} />} label="Tree House" orientation="up" className="-ml-[65px]" />
          <TriangleTile icon={<HouseWifi size={24} />} label="Villa" orientation="down" className="-ml-[65px]" />
          <TriangleTile icon={<Coffee size={24} />} label="Work Spaces" orientation="up" className="-ml-[65px]" />
        </div>
          
      </div>
      

    </div>
  );
};

export default QuickLinks;
