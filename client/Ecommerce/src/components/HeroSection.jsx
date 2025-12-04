import React from "react";
import HeroImage from "../assets/heroImage1.png";
import Button from "./button and Search/Sbutton";
import "../components/HeroSection.css";
import Input from "./button and Search/SearchBar";

const HeroSection = () => {
  return (
  <section className="w-full py-24 pb-60 bg-bg relative">

  <div className="max-w-7xl mx-auto px-6 flex flex-col items-start text-left gap-14">

    {/* Search Bar */}
    <div className=" flex justify-start">
      <div className="flex items-center ">
        <Input/>
      </div>
    </div>

    {/* Heading */}
 <h1 className="text-6xl font-extrabold tracking-tight text-primary" style={{ fontFamily: "Montserrat" }}>
  <span className="typewriter-loop">Shop the Future of </span>
  <span className="typewriter-loop text-pink-600">Fashion & Lifestyle</span>
</h1>

<p className="text-lg text-gray-500 max-w-xl">
  
 Fresh looks. Smart prices. Fashion that fits your vibe
 
</p>



    {/* Buttons */}
    <div className="flex gap-4 justify-start">
       <Button/>
      <button className="text-primary text-lg font-medium hover:underline">
        View Categories
      </button>
    </div>

 {/* Hero Image */}
<div className="absolute top-10 right-10 animate-slideUp">
  <img
    src={HeroImage}
    alt="Shopping"
    className="w-[550px] max-w-full object-contain drop-shadow-2xl"
  />
</div>


  </div>

  {/* Blurred Background */}
  <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full"></div>

</section>

  );
};

export default HeroSection;
