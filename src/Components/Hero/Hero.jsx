import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import { NavLink } from "react-router";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css/effect-fade";

// Example image list
const slideImages = [
  "/src/assets/hero.jpg",
  "/src/assets/hero1.avif",
  "/src/assets/hero3.jpg",
];

// Organization Icons
const icons = [
  { name: "DESCO", img: "/src/assets/desco.png" },
  { name: "NESCO", img: "/src/assets/NESCO.png" },
  { name: "WASA", img: "/src/assets/WASA.svg" },
  { name: "TITAS", img: "/src/assets/TITAS.png" },
  { name: "PDB", img: "/src/assets/BPDB.png" },
  { name: "DPDC", img: "/src/assets/DPDC.png" },
];

const Hero = () => {
  return (
    <div className="bg-blue-50">
      {/* Hero Banner */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 px-6 py-16">
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-900 md:leading-snug">
            সহজে বিল পরিশোধ করুন <br /> এখন আপনার নিজের শহর থেকে!
          </h1>
          <p className="text-gray-700 mb-6">
            এক প্ল্যাটফর্ম থেকে পান DESCO, WASA, TITAS সহ সকল সার্ভিসের বিল। <br />
            Division-wise support সহ সহজে ইউজার ফ্রেন্ডলি অভিজ্ঞতা।
          </p>
          <NavLink to="/auth/login" className="btn bg-blue-600 text-white hover:bg-blue-700">
            এখনই শুরু করুন
          </NavLink>
        </div>

          {/* Right Image Slider */}
        <div className="md:w-1/2">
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
                  className="w-full rounded-xl shadow-lg"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>

      {/* Trusted Organizations Slider */}
      <div className="max-w-6xl mx-auto py-12 px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-blue-900">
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
                  className="w-14 h-14 mx-auto mb-2"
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