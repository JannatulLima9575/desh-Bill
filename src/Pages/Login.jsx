import React, { useContext, useState } from "react";
import loginImage from "../../src/assets/login.avif";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import { NavLink } from "react-router";
import cancelIcon from "../../src/assets/cancel.svg";

const Login = () => {
  const { signIn } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn(email, password)
      .then(() => {
        navigate(from, { replace: true });
      })
      .catch((error) => {
        console.error(error);
        alert("Login failed. Please check credentials.");
      });
  };

  return (
    <div className="bg-blue-50 min-h-screen flex justify-center items-center">
      <div className="flex flex-col mx-4 md:flex-row bg-white rounded-xl shadow-lg overflow-hidden max-w-5xl w-full">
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
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-gray-700">
                  ইমেইল
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">
                  পাসওয়ার্ড
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  className="input input-bordered w-full"
                  required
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
                <NavLink
                  to="/auth/register"
                  className="text-blue-700 hover:underline cursor-pointer"
                >
                  রেজিস্টার করুন
                </NavLink>
              </p>
            </form>
          </div>
        </div>

        <div className="flex h-5 w-5 pt-3 rounded-4xl items-center md:justify-end md:ml-10 pb-5 pl-1">
        <NavLink to="/" className="">
        <img src={cancelIcon} className="md:w-5 md:h-5"/>
        </NavLink>
      </div>

      </div>
    </div>
  );
};

export default Login;