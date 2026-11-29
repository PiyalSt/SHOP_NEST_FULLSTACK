import React from "react";
import { IoMdArrowRoundBack } from "react-icons/io";

const CheckOut = () => {
  return (
    <div className="w-full px-30 py-12 space-y-10">
      <div className="space-y-4">
        <h2 className="text-4xl font-bold text-text-primary">Checkout</h2>
        <div className="w-full flex items-center justify-between gap-4 border-2 border-border py-4 px-6 rounded-md">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-text-primary text-white font-bold text-xs flex items-center justify-center rounded-full">
              1
            </div>
            <p className="text-sm font-medium text-text-primary">Shipping</p>
            <div className="w-50 h-1 bg-brand-primary/90 rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border text-text-secondary font-bold text-xs flex items-center justify-center rounded-full">
              2
            </div>
            <p className="text-sm font-medium text-text-primary">Delivery</p>
            <div className="w-50 h-1 bg-border rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border text-text-secondary font-bold text-xs flex items-center justify-center rounded-full">
              3
            </div>
            <p className="text-sm font-medium text-text-primary">Payment</p>
            <div className="w-50 h-1 bg-border rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border text-text-secondary font-bold text-xs flex items-center justify-center rounded-full">
              4
            </div>
            <p className="text-sm font-medium text-text-primary">Review</p>
            <div className="w-50 h-1 bg-border rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="w-full border-2 border-border p-8 rounded-md shadow">
        <h4 className="text-sm text-brand-secondary">Step 1 of 4</h4>
        <h2 className="text-xl text-text-primary font-medium mt-2">
          Shipping Information
        </h2>
        <div className="space-y-4 mt-4">
          <div className="w-full flex items-center justify-between gap-10">
            <div className="w-full">
              <h4 className="text-xs font-semibold text-text-primary">
                Full Name
              </h4>
              <input
                className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
                type="text"
                placeholder="Enter your name"
              />
            </div>
            <div className="w-full">
              <h4 className="text-xs font-semibold text-text-primary">
                Phone Number
              </h4>
              <input
                className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
                type="text"
                placeholder="Enter your phone number"
              />
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-text-primary">
              Email Address
            </h4>
            <input
              className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
              type="text"
              placeholder="Enter your email address"
            />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-text-primary">
              Street address
            </h4>
            <input
              className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
              type="text"
              placeholder="Address"
            />
          </div>
          <div className="w-full flex items-center gap-10">
            <div className="w-full">
              <h4 className="text-xs font-semibold text-text-primary">City</h4>
              <input
                className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
                type="text"
                placeholder="Dhaka"
              />
            </div>
            <div className="w-full">
              <h4 className="text-xs font-semibold text-text-primary">
                District / Area
              </h4>
              <input
                className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
                type="text"
                placeholder="Area"
              />
            </div>
            <div className="w-full">
              <h4 className="text-xs font-semibold text-text-primary">
                Postal code
              </h4>
              <input
                className="w-full py-2 px-4 border-2 border-border rounded-md text-sm text-text-primary"
                type="text"
                placeholder="1234"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input className="w-3.5 h-3.5" type="checkbox" id="save" />
            <label htmlFor="save" className="text-sm text-text-primary">
              Save this address for future orders
            </label>
          </div>
          <div className="flex items-center gap-10">
            <button className="flex justify-center items-center gap-2 text-sm bg-brand-secondary text-white py-3 w-full px-6 rounded-md active:scale-95 transition-all cursor-pointer">
              Back to Cart
            </button>
            <button className="flex justify-center items-center gap-2 text-sm bg-brand-accent text-white py-3 w-full px-6 rounded-md active:scale-95 transition-all cursor-pointer">
              Continue to Delivery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
