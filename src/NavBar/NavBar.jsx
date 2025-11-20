import { Menu, X } from "lucide-react";
import React, { use, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import "./NavBar.css";
import { AuthContext } from "../context/AuthContext";
const NavBar = () => {
  const { user, signOutUser } = use(AuthContext);

  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  // console.log(pathname);

  const handleSignOut = () => {
    signOutUser()
      .then(() => {})
      .catch((err) => console.log(err.message));
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/">All Products</NavLink>
      </li>
      <li>
        <NavLink to="/myproducts">My Products</NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink to="/profile">Profile</NavLink>
          </li>{" "}
          <li>
            <NavLink to="/createAProduct">Create Product</NavLink>
          </li>
        </>
      )}
    </>
  );
  return (
    <div className="bg-white border-b-2 border-purple-400 py-5 flex justify-between items-center">
      {/* first part */}
      <div className="flex items-center">
        <span className="md:hidden">
          <span onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</span>
          <ul className={`absolute bg-black ${open ? "top-15" : "-top-50"}`}>
            {links}
          </ul>
        </span>
        <span>
          <h1 className="font-bold text-3xl">
            Smart{" "}
            <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
              Deals
            </span>
          </h1>
        </span>
      </div>

      {/* center part */}
      <div className="hidden md:flex">
        <ul className="flex gap-5">{links}</ul>
      </div>

      {/* End part */}
      {user ? (
        <button
          onClick={handleSignOut}
          className="w-30 rounded-sm text-center py-2  text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]"
        >
          Sign Out
        </button>
      ) : (
        <div className="flex gap-3">
          <Link
            to="/login"
            className={
              pathname === "/login"
                ? "w-30 rounded-sm text-center py-2  text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]"
                : " w-30 rounded-sm text-center py-2 text-[#632EE3] border-2 border-[#632EE3]"
            }
          >
            Login
          </Link>

          <Link
            to="/register"
            className={
              pathname === "/register"
                ? "w-30 rounded-sm text-center py-2 text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2]"
                : "w-30 rounded-sm text-center py-2 text-[#632EE3] border-2 border-[#632EE3]"
            }
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default NavBar;

// masuma ahmed
