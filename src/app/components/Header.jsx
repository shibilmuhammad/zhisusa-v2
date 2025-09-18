import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Header = () => {
  return (
    <div className="">
      <div className="relative drop-shadow-2xl lg:px-8  bg-gradient-to-b px-4  max-w-full overflow-hidden py-3 z-50 from-[#3E5578] to-[#7DC2E4] h-[240px] sm:h-[100px] lg:clip-path-none flex sm:items-center pt-[8%] sm:pt-0 justify-center  clip-curve-bottom text-white">
        <div className="sm:flex justify-between w-full">
          {" "}
          {/* Logo */}
          <Link href="/">
            <Image
              src="/images/Dev/Title.png"
              alt="Description of your image"
              width={500} // Required for local images
              height={300} // Required for local images
            />
            <Image
              src="/images/Dev/Title Reflection.png"
              alt="Description of your image"
              width={500} // Required for local images
              height={300} // Required for local images
              className="sm:hidden absolute -z-50 opacity-25"
            />
          </Link>
      
          <div className=" flex flex-col  mt-5 items-center sm:mt-2 justify-between sm:justify-between w-full z-[60] ">
            {/* <div className="flex w-full   -mt-8 justify-center">
              <Menu className="size-6 stroke-1 " />
            </div> */}
            <div className="text-sm sm:text-lg w-full sm:w-8/12  flex justify-between ">
                <p>About Us</p>
                <Link className="mt-2 sm:mt-0" href="/leisure">Leisure</Link>

                <Link className="mt-4 sm:mt-0" href="/accommadation">Live</Link>
                <Link href={'/work'} className="mt-2 sm:mt-0">Work </Link>
                <p>Gallery</p>
            </div>
             
          </div>
        </div>
        <div> {/*Navigations */}</div>
      </div>
    </div>
  );
};

export default Header;
