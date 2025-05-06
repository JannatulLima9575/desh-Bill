import React, { use } from 'react';
import registerImage from "../../src/assets/register.avif";
import cancelIcon from "../../src/assets/cancel.svg";
import { NavLink } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Register = () => {
  const {createUser, setUser} = use(AuthContext);
  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;

    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;
    console.log({name, email, photo, password});
    createUser(email, password).then((result) => {
      const user = result.user;
      // console.log(user);
      setUser(user);
    })
    .catch((error) => {
      const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage);
    });
  };
  return (
    <div className="bg-blue-50 min-h-screen flex justify-center items-center">
      <div className="flex flex-col mx-4 md:flex-row bg-white rounded-xl shadow-lg overflow-hidden max-w-5xl w-full">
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
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block mb-1 text-sm text-gray-700">নাম</label>
                <input
                  name='name'
                  type="text"
                  placeholder="আপনার নাম"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">ইমেইল</label>
                <input
                  name='email'
                  type="email"
                  placeholder="you@example.com"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">ফটো URL</label>
                <input
                  name='photo'
                  type="text"
                  placeholder="https://your-photo-link.com"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">পাসওয়ার্ড</label>
                <input
                  name='password'
                  type="password"
                  placeholder="********"
                  className="input input-bordered w-full"
                  required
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
                <NavLink to="/auth/login" className="text-blue-700 hover:underline cursor-pointer">
                  লগইন করুন
                </NavLink>
              </p>
            </form>
          </div>
        </div>

        <div className="flex h-5 w-5 pt-3 rounded-4xl items-center md:justify-end md:ml-10 pb-5 pl-1">
        <NavLink to="/" className="">
        <img src={cancelIcon} className='md:w-5 md:h-5' />
        </NavLink>
      </div>

      </div>
    </div>
  );
};

export default Register;