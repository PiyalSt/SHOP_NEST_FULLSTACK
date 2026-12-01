import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { LuUser } from "react-icons/lu";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <div className="w-full border-b-2 border-border">
      {/* Announcement Bar */}
      <div className="w-full px-30 py-2.5 text-center bg-brand-primary">
        <p className="text-white font-normal text-sm">
          Free shipping on orders over $50 · Use code NEST10 for 10% off your
          first order
        </p>
      </div>

      {/* Header */}
      <div className="w-full flex items-center justify-between gap-4 px-30 py-5">
        <Link to={"/"} className="flex items-center gap-2">
          <h2 className="py-2 px-2 rounded-md bg-blue-500 font-bold text-white">
            S
          </h2>
          <h2 className="font-bold text-brand-primary text-xl">
            SHOP<span className="text-brand-accent">_NEST</span>
          </h2>
        </Link>
        <div className="flex gap-4">
          <Link to={"/"} className="text-sm text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            Home
          </Link>
          <Link to={'/shop'} className="text-sm text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            Shop
          </Link>
          <Link to={"/"} className="text-sm text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            Categories
          </Link>
          <Link to={"/"} className="text-sm text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            Deals
          </Link>
          <Link to={"/"} className="text-sm text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            New Arrivals
          </Link>
        </div>
        <div className="w-full max-w-100 flex items-center justify-between gap-4 border-2 border-border rounded-full px-4 py-2 bg-bg-secondary">
          <input
            className="w-full text-sm text-brand-primary outline-0"
            type="text"
            placeholder="Search product and brands..."
          />
          <FiSearch className="text-md text-brand-primary cursor-pointer hover:text-brand-accent transition-all duration-300" />
        </div>
        <div className="flex items-center gap-4">
          <Link to={"/auth/login"}>
            <LuUser className="text-xl text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300" />
          </Link>
          <div className="relative">
            <FaRegHeart className="text-lg text-brand-primary hover:text-brand-accent cursor-pointer transition-all duration-300" />
            <div className="absolute -top-3 -right-3 w-5 h-5 rounded-full bg-brand-accent flex items-center justify-center text-xs text-white">
              2
            </div>
          </div>
          <Link to={"/cart"} className="py-2 px-4 bg-brand-primary hover:bg-brand-primary/95 rounded-2xl text-white text-sm cursor-pointer">
            Cart
            <span className="ml-2 px-1 rounded-full bg-brand-accent text-sm">
              2
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
