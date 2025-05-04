import React from 'react';
import loginImage from "../../src/assets/login.avif";
import { Link } from 'react-router';

const Login = () => {
  return (
    <div className="bg-blue-50 min-h-screen flex justify-center items-center">
      <div className="flex flex-col md:flex-row bg-white rounded-xl shadow-lg overflow-hidden max-w-5xl w-full">
        {/* Image Section */}
        <div className="hidden md:flex items-center justify-center bg-white p-8">
          <img
            src={loginImage}
            alt="Login Visual"
            className="w-full max-w-sm object-contain"
          />
        </div>

        {/* Login Form Section */}
        <div className="w-full md:w-1/2 p-8 flex items-center justify-center">
          <div className="w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-blue-900 text-center">
              লগইন করুন
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-gray-700">ইমেইল</label>
                <input
                  type="email"
                  placeholder="you@example.com"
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
              <div className="text-right text-sm text-blue-600 hover:underline cursor-pointer">
                পাসওয়ার্ড ভুলে গেছেন?
              </div>
              <button
                type="submit"
                className="btn bg-blue-600 text-white w-full hover:bg-blue-700"
              >
                লগইন
              </button>
              <p className="text-center text-sm text-gray-600 mt-4">
                নতুন ইউজার?{" "}
                <Link to="/register" className="text-blue-700 hover:underline cursor-pointer">
                  রেজিস্টার করুন
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
