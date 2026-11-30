import React from "react";
import { CiEdit } from "react-icons/ci";
import { FaDeleteLeft } from "react-icons/fa6";
import { TiArrowSortedUp } from "react-icons/ti";

const Dashboard = () => {
  return (
    <div className="w-full h-screen py-4 px-8 space-y-10 overflow-scroll">
      <div>
        <h2 className="text-3xl text-text-primary font-bold">
          Dashboard Overview
        </h2>
        <p className="text-sm text-text-secondary">
          Welcome back! Here's what's happening with SHOP_NEST today.
        </p>
      </div>
      <div className="w-full flex items-center justify-between gap-10">
        <div className="w-full py-4 px-8 bg-white rounded-md shadow space-y-2">
          <h4 className="text-sm text-text-secondary">Total Revenue</h4>
          <h2 className="text-2xl font-bold text-text-primary">$282,590</h2>
          <p className="flex items-center text-sm gap-1 text-text-secondary">
            <span className="flex items-end text-sm text-green-400">
              <TiArrowSortedUp className="text-xl" />
              12.5%
            </span>
            vs last month
          </p>
        </div>
        <div className="w-full py-4 px-8 bg-white rounded-md shadow space-y-2">
          <h4 className="text-sm text-text-secondary">Total Orders</h4>
          <h2 className="text-2xl font-bold text-text-primary">$282,590</h2>
          <p className="flex items-center text-sm gap-1 text-text-secondary">
            <span className="flex items-end text-sm text-green-400">
              <TiArrowSortedUp className="text-xl" />
              12.5%
            </span>
            vs last month
          </p>
        </div>
        <div className="w-full py-4 px-8 bg-white rounded-md shadow space-y-2">
          <h4 className="text-sm text-text-secondary">Total Customers</h4>
          <h2 className="text-2xl font-bold text-text-primary">$282,590</h2>
          <p className="flex items-center text-sm gap-1 text-text-secondary">
            <span className="flex items-end text-sm text-green-400">
              <TiArrowSortedUp className="text-xl" />
              12.5%
            </span>
            vs last month
          </p>
        </div>
        <div className="w-full py-4 px-8 bg-white rounded-md shadow space-y-2">
          <h4 className="text-sm text-text-secondary">Total Products</h4>
          <h2 className="text-2xl font-bold text-text-primary">$282,590</h2>
          <p className="flex items-center text-sm gap-1 text-text-secondary">
            <span className="flex items-end text-sm text-green-400">
              <TiArrowSortedUp className="text-xl" />
              12.5%
            </span>
            vs last month
          </p>
        </div>
      </div>
      <div className="py-4  border border-border rounded-md shadow">
        <div className="w-full grid grid-cols-7 justify-items-center border-b-2 border-border pb-4">
          <div className="text-sm text-text-secondary font-semibold col-span-2">
            Product
          </div>
          <div className="text-sm text-text-secondary font-semibold">
            Category
          </div>
          <div className="text-sm text-text-secondary font-semibold">Price</div>
          <div className="text-sm text-text-secondary font-semibold">Stock</div>
          <div className="text-sm text-text-secondary font-semibold">
            Status
          </div>
          <div className="text-sm text-text-secondary font-semibold">
            Actions
          </div>
        </div>
        <div className="w-full grid grid-cols-7 items-center justify-items-center px-2 py-4">
          <div className="col-span-2 flex items-center gap-2">
            <div className="w-10 h-10 rounded-md bg-amber-200"></div>
            <h2 className="text-text-primary font-medium text-sm">
              Wireless Noise-Cancelling Headphones
            </h2>
          </div>
          <div className="text-sm text-text-primary font-medium">
            Electronics
          </div>
          <div className="text-sm text-text-primary font-medium">$140.00</div>
          <div className="text-sm text-text-primary font-medium">124</div>
          <div className="py-1 px-2 rounded-md bg-green-400 text-sm text-white font-medium">
            active
          </div>
          <div className="flex items-center gap-2">
            <button className="py-1 px-2 rounded-md text-white bg-green-400">
              <CiEdit />
            </button>
            <button className="py-1 px-2 rounded-md text-white bg-red-500">
              <FaDeleteLeft />
            </button>
          </div>
        </div>
      </div>

      <div className="py-10"></div>
    </div>
  );
};

export default Dashboard;
