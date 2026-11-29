import React from "react";

const CheckOutStepTwo = () => {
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
            <div className="w-6 h-6 border-2 border-border bg-brand-primary text-white font-bold text-xs flex items-center justify-center rounded-full">
              2
            </div>
            <p className="text-sm font-medium text-text-primary">Delivery</p>
            <div className="w-50 h-1 bg-brand-primary/90 rounded-full"></div>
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
        <h4 className="text-sm text-brand-secondary">Step 2 of 4</h4>
        <h2 className="text-xl text-text-primary font-medium mt-2">
          Delivery Method
        </h2>
        <div className="w-full space-y-4 mt-4">
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="stn" />
              <label
                htmlFor="stn"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                Standard Delivery
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                3-5 business days
              </p>
            </div>
            <div className="text-sm text-green-400">Free</div>
          </div>
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="stnn" />
              <label
                htmlFor="stnn"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                Express Delivery
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                1–2 business days
              </p>
            </div>
            <div className="text-sm text-green-400">$5.00</div>
          </div>
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="stnnn" />
              <label
                htmlFor="stnnn"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                Same-day (Dhaka only)
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                Order before 2 PM
              </p>
            </div>
            <div className="text-sm text-green-400">$9.00</div>
          </div>

          <div className="flex items-center gap-10 pt-4">
            <button className="flex justify-center items-center gap-2 text-sm bg-brand-secondary text-white py-3 w-full px-6 rounded-md active:scale-95 transition-all cursor-pointer">
              Back
            </button>
            <button className="flex justify-center items-center gap-2 text-sm bg-brand-accent text-white py-3 w-full px-6 rounded-md active:scale-95 transition-all cursor-pointer">
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOutStepTwo;
