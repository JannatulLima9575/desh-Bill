import React from 'react';
import registerImage from "../../src/assets/register.avif";

const Register = () => {
  return (
    <div className="bg-blue-50 min-h-screen flex justify-center items-center">
      <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-lg overflow-hidden max-w-5xl w-full">
        {/* Image Section */}
        <div className="hidden md:flex items-center justify-center bg-white p-8">
          <img
            src={registerImage}
            alt="Register Visual"
            className="w-full max-w-sm object-contain"
          />
        </div>

        {/* Register Form Section */}
        <div className="w-full md:w-1/2 p-8 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-blue-900 text-center">
              রেজিস্টার করুন
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-gray-700">নাম</label>
                <input
                  type="text"
                  placeholder="আপনার নাম"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">ইমেইল</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">ফটো URL</label>
                <input
                  type="text"
                  placeholder="https://your-photo-link.com"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">পাসওয়ার্ড</label>
                <input
                  type="password"
                  placeholder="********"
                  className="input input-bordered w-full"
                />
              </div>
              <button
                type="submit"
                className="btn bg-blue-600 text-white w-full hover:bg-blue-700"
              >
                রেজিস্টার
              </button>
              <p className="text-center text-sm text-gray-600 mt-4">
                একাউন্ট আছে?{" "}
                <span className="text-blue-700 hover:underline cursor-pointer">
                  লগইন করুন
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;