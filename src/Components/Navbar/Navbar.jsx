import React, { useContext } from "react";
import { AuthContext } from "../../Provider/AuthProvider";
import { getAuth, signOut } from "firebase/auth";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const auth = getAuth();

  const handleLogout = () => {
    signOut(auth)
      .then(() => console.log("User logged out"))
      .catch((error) => console.error("Logout error:", error));
  };

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "underline underline-offset-4 font-semibold"
      : "hover:underline underline-offset-4";

  return (
    <div className="navbar w-11/12 mx-auto bg-[#E2E8F0] text-[#1E3A8A] shadow-sm rounded-lg mt-2">
      {/* Logo (Left) */}
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            {/* Hamburger Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-white rounded-box w-52"
          >
            <li>
              <NavLink to="/" className={navLinkStyle}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/bills" className={navLinkStyle}>
                Bills Page
              </NavLink>
            </li>
            <li>
              <NavLink to="/profile" className={navLinkStyle}>
                My Profile
              </NavLink>
            </li>
            {!user && (
              <>
                <li>
                  <NavLink to="/auth/login" className="text-[#1E3A8A]">
                    Login
                  </NavLink>
                </li>
                <li>
                  <NavLink to="/auth/register" className="text-[#1E3A8A]">
                    Register
                  </NavLink>
                </li>
              </>
            )}
          </ul>
        </div>
        <Link to="/" className="text-2xl font-bold text-[#1E3A8A]">DeshBill</Link>
      </div>

      {/* Center Links (Desktop only) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-4">
          <li>
            <NavLink to="/" className={navLinkStyle}>
              Home
            </NavLink>
            </li>
          <li>
            <NavLink to="/bills" className={navLinkStyle}>
              Bills Page
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile" className={navLinkStyle}>
              My Profile
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Right Side Auth/Profile */}
      <div className="navbar-end space-x-2">
        {!user ? (
          <div className="hidden lg:flex gap-2">
            <NavLink to="/auth/login" className="btn btn-outline btn-primary">
              Login
            </NavLink>
            <NavLink to="/auth/register" className="btn btn-outline btn-primary">
              Register
            </NavLink>
          </div>
        ) : (
          <div className="dropdown dropdown-end">
            <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
              <div className="w-10 rounded-full">
                <img
                  src={user.photoURL || "https://cdn-icons-png.flaticon.com/512/9187/9187604.png"}
                  alt="profile"
                />
              </div>
            </label>
            <ul
              tabIndex={0}
              className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-white rounded-box w-48 text-left"
            >
              <li className="px-2 py-1">
                <span className="font-medium">Balance:</span> ১০,০০০ BDT
              </li>
              <li>
                <button onClick={handleLogout} className="text-left w-full px-2 py-1 hover:bg-gray-100 rounded">
                  Log Out
                </button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
