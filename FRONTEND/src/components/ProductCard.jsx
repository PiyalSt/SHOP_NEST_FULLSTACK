import React from "react";
import { FaStar } from "react-icons/fa";

const ProductCard = () => {
  return (
    <div className="w-full py-10 px-8 border-2 border-border rounded-md">
      <div className="w-full h-60 relative">

        <div className="absolute -top-6 -left-4 py-1 px-2 bg-brand-accent text-white text-xs rounded-full">-20%</div>
      </div>
      <div>
        <span className="text-xs text-text-secondary font-medium">SONIX</span>
        <h2 className="text-text-primary font-bold">
          Wireless Noise-Cancelling Headphones
        </h2>
        <div className="flex items-center gap-2">
          <FaStar className="text-text-secondary" />
          <p className="text-sm text-text-secondary">4.8 (326)</p>
        </div>
        <div className="flex items-center gap-4">
          <p className="text-base font-bold text-text-primary">$ 149.00</p>
          <p className="text-sm line-through text-red-500">$ 149.00</p>
        </div>
      </div>
      <div className="mt-4">
        <button className="w-full py-2 bg-text-primary rounded-md text-white font-medium transition-all duration-300 active:scale-95 cursor-pointer">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
