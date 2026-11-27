import React from "react";

const Footer = () => {
  return (
    <div className="w-full px-30 py-14 bg-text-primary">
      <div className="w-full flex items-start justify-between border-b-2 border-gray-800 pb-10">
        <div className="space-y-2">
          <h2 className="font-bold text-white text-xl">
            SHOP<span className="text-brand-accent">_NEST</span>
          </h2>
          <p className="text-sm text-gray-400">
            Your trusted destination for quality products at fair prices.
          </p>
        </div>
        <div className="flex gap-20">
          <div className="space-y-3">
            <h2 className="text-base font-medium text-white">Shop</h2>
            <div className="space-y-1">
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Electronics
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Fashion
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Home & Living
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Beauty
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <h2 className="text-base font-medium text-white">Support</h2>
            <div className="space-y-1">
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Help Center
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Shipping & Returns
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Track Order
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Contact Us
              </p>
            </div>
          </div>
          <div className="space-y-3">
            <h2 className="text-base font-medium text-white">Company</h2>
            <div className="space-y-1">
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                About Us
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Careers
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Privacy Policy
              </p>
              <p className="text-gray-400 hover:underline cursor-pointer text-sm">
                Terms of Service
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full flex items-center justify-between pt-10 ">
        <p className="text-sm text-gray-400">&copy; 2027 SHOP_NEST. All rights reserved!</p>
        <p className="text-sm text-gray-400">Cash on Delivery - bKash - Nagad - Card</p>
      </div>
    </div>
  );
};

export default Footer;
