import React from "react";
import { Link } from "react-router";

const Sidebar = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-between bg-brand-primary py-4 px-8">
      <div className="space-y-6">
        {/* Admin Logo */}
        <div className="flex items-center gap-2">
          <div className="py-1 px-2 bg-brand-secondary rounded-md font-bold text-white">
            S
          </div>
          <div className="text-white font-bold">
            SHOP
            <span className="text-brand-accent">_NEST</span>
          </div>
          <div className="text-sm text-text-secondary font-semibold">admin</div>
        </div>

        {/* Side Menu */}
        <div className="space-y-2">
          <h4 className="text-sm text-text-secondary">MENU</h4>
          <div className="space-y-2">
            <Link
              to={"/admin/dashboard"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Dashboard
            </Link>
            <Link
              to={"/admin/products"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Create Products
            </Link>
            <Link
              to={"/admin/categories"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Categories
            </Link>
            <Link
              to={"/admin/orders"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Orders
            </Link>
            <Link
              to={"/admin/customers"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Customers
            </Link>
            <Link
              to={"/admin/coupons"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Coupons
            </Link>
            <Link
              to={"/admin/settings"}
              className="flex items-center gap-2 text-text-secondary font-semibold py-2 px-4 rounded-md hover:bg-brand-secondary hover:text-white group cursor-pointer active:scale-95 transition-all"
            >
              <div className="w-2 h-2 rounded-full bg-text-secondary group-hover:bg-white"></div>
              Settings
            </Link>
          </div>
        </div>
      </div>
      <Link to={"/"}>
        <button className="w-full py-3 bg-brand-accent text-white rounded-full text-sm font-medium active:scale-95 transition-all cursor-pointer">
          Continue Shopping
        </button>
      </Link>
    </div>
  );
};

export default Sidebar;
