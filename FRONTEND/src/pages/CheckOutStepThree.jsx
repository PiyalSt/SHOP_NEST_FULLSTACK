import React from "react";

const CheckOutStepThree = () => {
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
            <div className="w-6 h-6 border-2 border-border bg-brand-primary text-white font-bold text-xs flex items-center justify-center rounded-full">
              3
            </div>
            <p className="text-sm font-medium text-text-primary">Payment</p>
            <div className="w-50 h-1 bg-brand-primary/90 rounded-full"></div>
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
        <h4 className="text-sm text-brand-secondary">Step 3 of 4</h4>
        <h2 className="text-xl text-text-primary font-medium mt-2">
          Payment Method
        </h2>
        <div className="w-full space-y-4 mt-4">
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="cash" />
              <label
                htmlFor="cash"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                Cash on Delivery
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                Pay with cash when your order arrives
              </p>
            </div>
          </div>
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="bkash" />
              <label
                htmlFor="bkash"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                bKash
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                Pay securely with your bKash account
              </p>
            </div>
          </div>
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="nagad" />
              <label
                htmlFor="nagad"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                Nagad
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                Pay securely with your Nagad account
              </p>
            </div>
          </div>
          <div className="w-full flex items-center justify-between border-2 py-2 px-4 rounded-md border-border">
            <div className="flex items-center gap-2">
              <input type="radio" className="w-4 h-4 rounded-md" id="card" />
              <label
                htmlFor="card"
                className="text-sm font-medium text-text-primary cursor-pointer"
              >
                Card Payment
              </label>
              <p className="text-sm font-medium text-text-secondary ml-2">
                Visa, Mastercard or Amex
              </p>
            </div>
          </div>

          <p className="text-sm text-text-secondary">Payment options are for demonstration only. No real payment will be processed.</p>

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

export default CheckOutStepThree;
