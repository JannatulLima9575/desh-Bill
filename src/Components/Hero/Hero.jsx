import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { NavLink } from "react-router";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css/effect-fade";

// Slide Image list
import hero1 from "../../assets/hero.jpg"
import hero2 from "../../assets/hero1.avif"
import hero3 from "../../assets/hero3.jpg"

// Import Organization Icons
import DESCO from "../../assets/desco.png"
import NESCO from "../../assets/NESCO.png"
import WASA from "../../assets/WASA.svg"
import TITAS from "../../assets/TITAS.png"
import PDB from "../../assets/BPDB.png"
import DPDC from "../../assets/DPDC.png"

// Image list
const slideImages = [hero1, hero2, hero3];

// Organization Icons
const icons = [
  { name: "DESCO", img: DESCO  },
  { name: "NESCO", img:NESCO},
  { name: "WASA", img: WASA},
  { name: "TITAS", img: TITAS},
  { name: "PDB", img: PDB },
  { name: "DPDC", img: DPDC },
];

const Hero = () => {
  return (
    <div className="bg-blue-50">
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-10 px-4 sm:px-6 py-10 md:py-16">
        {/* Text */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-blue-900 leading-snug">
            সহজে বিল পরিশোধ করুন এখন আপনার নিজের শহর থেকে!
          </h1>
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            এক প্ল্যাটফর্ম থেকে পান DESCO, WASA, TITAS সহ সকল সার্ভিসের বিল। <br />
            Division-wise support সহ সহজে ইউজার ফ্রেন্ডলি অভিজ্ঞতা।
          </p>
          <NavLink
            to="/auth/login"
            className="btn bg-blue-600 text-white hover:bg-blue-700"
          >
            এখনই শুরু করুন
          </NavLink>
        </div>

        {/* Image Slider */}
        <div className="w-full md:w-1/2 mb-6 md:mb-0">
          <Swiper
            modules={[Autoplay, EffectFade]}
            autoplay={{ delay: 2500, disableOnInteraction: false }}
            effect="fade"
            loop={true}
            className="rounded-xl overflow-hidden shadow-xl"
          >
            {slideImages.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                  alt={`Slide ${index}`}
                  className="w-full h-[220px] sm:h-[300px] md:h-[400px] lg:h-[480px] xl:h-[550px] object-cover rounded-xl"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Trusted Organizations */}
      <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-8 text-blue-900">
          আমরা যাদের সাথে কাজ করি
        </h2>

        <Swiper
          slidesPerView={2}
          spaceBetween={20}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 5 },
          }}
          pagination={{ clickable: true }}
          modules={[Pagination]}
        >
          {icons.map((icon) => (
            <SwiperSlide key={icon.name}>
              <div className="bg-white p-4 rounded-xl shadow text-center transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <img
                  src={icon.img}
                  alt={icon.name}
                  className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-2 object-contain"
                />
                <p className="text-sm font-medium">{icon.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Hero;
