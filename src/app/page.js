'use client'
import Image from "next/image";
import Header from "./components/Header";
import HomeFirstPart from "./components/HomeFirstPart";
import HomeSecondPart from "./components/HomeSecondPart";
import BookingCard from "./components/BookingCard";
import BookingCardReflection from "./components/BookingCardReflection";
import HomeBookNow from "./components/HomeBookNow";
import ActivitesHomePage from "./components/ActivitesHomePage";
import ReviewsHomePage from "./components/ReviewsHomePage";
import QuickLinks from "./components/QuickLinks";
import ZhisusaHome from "./components/ZhisusaHome";
import Footer from "./components/Footer";
import ImageSlider from "./components/ImageSlider";

export default function Home() {
  return (
    <div className="bg-white">
     <Header />
      <div className="-mt-28">
         <HomeFirstPart />
          <div className="sm:block hidden">
             <ImageSlider />
          </div>
       
          <div className="bg-gradient-to-b from-[#BFEAFF] to-white">
            <HomeSecondPart />
            <BookingCard />
          </div>
            <BookingCardReflection />
          <HomeBookNow />
          <ActivitesHomePage />
          <ReviewsHomePage />
          <QuickLinks />
          <ZhisusaHome />
          <Footer />
      </div>
    
    </div>
  );
}
