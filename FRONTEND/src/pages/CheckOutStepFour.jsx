import React from "react";

const CheckOutStepFour = () => {
  return (
    <div className="w-full px-30 py-12 space-y-10">
      <div className="space-y-4">
        <h2 className="text-4xl font-bold text-text-primary">Checkout</h2>
        <div className="w-full flex items-center justify-between gap-4 border-2 border-border py-4 px-6 rounded-md">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-400 text-white font-bold text-xs flex items-center justify-center rounded-full">
              ✓
            </div>
            <p className="text-sm font-medium text-text-primary">Shipping</p>
            <div className="w-50 h-1 bg-green-400 rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border bg-green-400 text-white font-bold text-xs flex items-center justify-center rounded-full">
              ✓
            </div>
            <p className="text-sm font-medium text-text-primary">Delivery</p>
            <div className="w-50 h-1 bg-green-400 rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border bg-green-400 text-white font-bold text-xs flex items-center justify-center rounded-full">
              ✓
            </div>
            <p className="text-sm font-medium text-text-primary">Payment</p>
            <div className="w-50 h-1 bg-green-400 rounded-full"></div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 border-2 border-border bg-brand-primary text-white font-bold text-xs flex items-center justify-center rounded-full">
              4
            </div>
            <p className="text-sm font-medium text-text-primary">Review</p>
            <div className="w-50 h-1 bg-brand-primary/90 rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="w-full border-2 border-border p-8 rounded-md shadow">
        <h4 className="text-sm text-brand-secondary">Step 4 of 4</h4>
        <h2 className="text-xl text-text-primary font-medium mt-2">
          Review Your Order
        </h2>
        <div className="w-full space-y-4 mt-4">
          <div className="w-full flex items-center justify-between py-4 px-6 bg-bg-secondary rounded-md">
            <div className="space-y-0.5">
              <h4 className="text-xs text-text-secondary font-medium">
                Shipping address
              </h4>
              <h2 className="font-medium text-text-primary">
                Rafiq Ahmed · 01712 345 678
              </h2>
              <p className="text-sm text-text-secondary">
                House 12, Road 5, Sector 7, Uttara, Dhaka 1230
              </p>
            </div>
            <div>
              <button className="text-sm py-2 px-4 bg-brand-primary rounded-md text-white cursor-pointer active:scale-95 transition-all">
                Edit
              </button>
            </div>
          </div>
          <div className="w-full flex items-center justify-between py-4 px-6 bg-bg-secondary rounded-md">
            <div className="space-y-0.5">
              <h4 className="text-xs text-text-secondary font-medium">
                Shipping address
              </h4>
              <h2 className="font-medium text-text-primary">
                Rafiq Ahmed · 01712 345 678
              </h2>
              <p className="text-sm text-text-secondary">
                House 12, Road 5, Sector 7, Uttara, Dhaka 1230
              </p>
            </div>
            <div>
              <button className="text-sm py-2 px-4 bg-brand-primary rounded-md text-white cursor-pointer active:scale-95 transition-all">
                Edit
              </button>
            </div>
          </div>
          <div className="w-full flex items-center justify-between py-4 px-6 bg-bg-secondary rounded-md">
            <div className="space-y-0.5">
              <h4 className="text-xs text-text-secondary font-medium">
                Shipping address
              </h4>
              <h2 className="font-medium text-text-primary">
                Rafiq Ahmed · 01712 345 678
              </h2>
              <p className="text-sm text-text-secondary">
                House 12, Road 5, Sector 7, Uttara, Dhaka 1230
              </p>
            </div>
            <div>
              <button className="text-sm py-2 px-4 bg-brand-primary rounded-md text-white cursor-pointer active:scale-95 transition-all">
                Edit
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input className="w-4 h-4 rounded-md!" type="checkbox" id="agree" />
            <label
              htmlFor="agree"
              className="text-sm text-text-primary cursor-pointer"
            >
              I agree to the Terms of Service and Privacy Policy
            </label>
          </div>

          <div className="flex items-center gap-10 pt-4">
            <button className="flex justify-center items-center gap-2 text-sm bg-brand-secondary text-white py-3 w-full px-6 rounded-md active:scale-95 transition-all cursor-pointer">
              Back
            </button>
            <button className="flex justify-center items-center gap-2 text-sm bg-brand-accent text-white py-3 w-full px-6 rounded-md active:scale-95 transition-all cursor-pointer">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOutStepFour;
