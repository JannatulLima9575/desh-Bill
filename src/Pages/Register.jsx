import React, { useContext, useState } from 'react';
import registerImage from "../../src/assets/register.avif";
import cancelIcon from "../../src/assets/cancel.svg";
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';

const Register = () => {
  const { createUser, setUser, updateUserProfile, signInWithGoogle } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photo = form.photo.value;
    const password = form.password.value;

    // Password Validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long!");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("The password must contain at least one uppercase letter!");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("The password must contain at least one lowercase letter!");
      return;
    }

    setError("");

    createUser(email, password)
      .then((result) => {
        const loggedUser = result.user;
        setUser(loggedUser);

        updateUserProfile(name, photo).then(() => {
          toast.success("✅ Welcome!", {
            autoClose: 2000,
            position: "top-center",
          });
          navigate('/');
        });
      })
      .catch((error) => {
        setError(error.message);
        toast.error(`❌ ${error.message}`, {
          autoClose: 3000,
          position: "top-center",
        });
      });
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithGoogle();
      const loggedUser = result.user;
      setUser(loggedUser);
      toast.success("✅ Welcome with Google!", {
        autoClose: 2000,
        position: "top-center",
      });
      navigate('/');
    } catch (error) {
      toast.error(`❌ ${error.message}`, {
        autoClose: 3000,
        position: "top-center",
      });
    }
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
                  name="name"
                  type="text"
                  placeholder="আপনার নাম"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">ইমেইল</label>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">ফটো URL</label>
                <input
                  name="photo"
                  type="text"
                  placeholder="https://your-photo-link.com"
                  className="input input-bordered w-full"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-sm text-gray-700">পাসওয়ার্ড</label>
                <input
                  name="password"
                  type="password"
                  placeholder="********"
                  className="input input-bordered w-full"
                  required
                />
              </div>

              {error && <p className="text-sm text-red-500">{error}</p>}

              <button
                type="submit"
                className="btn bg-blue-600 text-white w-full hover:bg-blue-700"
              >
                রেজিস্টার
              </button>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="btn bg-red-600 text-white w-full mt-4 hover:bg-red-700"
              >
                Google দিয়ে রেজিস্টার করুন
              </button>

              <p className="text-center text-sm text-gray-600 mt-4">
                একাউন্ট আছে?{" "}
                <NavLink
                  to="/auth/login"
                  className="text-blue-700 hover:underline cursor-pointer"
                >
                  লগইন করুন
                </NavLink>
              </p>
            </form>
          </div>
        </div>

        <div className="flex h-5 w-5 pt-3 rounded-4xl items-center md:justify-end md:ml-10 pb-5 pl-1">
          <NavLink to="/">
            <img src={cancelIcon} className="md:w-5 md:h-5" />
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default Register;