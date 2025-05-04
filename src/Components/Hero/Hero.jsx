import React from 'react';
import heroImage from "../../../src/assets/hero.jpg";
// Optional: আপনি চাইলে icons আলাদা ফাইল থেকেও import করতে পারেন
const icons = [
    { name: "DESCO", img: "https://i.ibb.co/8gCQdT4/desco.png" },
    { name: "NESCO", img: "https://i.ibb.co/1fYdTYj/nesco.png" },
    { name: "WASA", img: "https://i.ibb.co/S5bT8Pc/wasa.png" },
    { name: "TITAS", img: "https://i.ibb.co/ZmHdXW9/titas.png" },
    { name: "PDB", img: "https://i.ibb.co/yd1PNnN/pdb.png" },
  ];

const Hero = () => {
    return (
        <div className="bg-blue-50">
        {/* Hero Banner */}
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 px-6 py-16">
          <div className="md:w-1/2 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-900">
              সহজে বিল পরিশোধ করুন <br /> এখন আপনার নিজের শহর থেকে!
            </h1>
            <p className="text-gray-700 mb-6">
              এক প্ল্যাটফর্ম থেকে পান DESCO, WASA, TITAS সহ সকল সার্ভিসের বিল। <br />
              Division-wise support সহ সহজে ইউজার ফ্রেন্ডলি অভিজ্ঞতা।
            </p>
            <button className="btn bg-blue-600 text-white hover:bg-blue-700">
              এখনই শুরু করুন
            </button>
          </div>
          <div className="md:w-1/2">
            <img
              src={heroImage}
              alt="Hero Winter"
              className="w-full rounded-xl shadow-lg"
            />
          </div>
        </div>
  
        {/* Trusted Organizations Section */}
        <div className="max-w-6xl mx-auto py-12 px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-blue-900">
            আমরা যাদের সাথে কাজ করি
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {icons.map((icon) => (
              <div
                key={icon.name}
                className="bg-white p-4 rounded-xl shadow text-center hover:shadow-md transition"
              >
                <img
                  src={icon.img}
                  alt={icon.name}
                  className="w-14 h-14 mx-auto mb-2"
                />
                <p className="text-sm font-medium">{icon.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
};

export default Hero;