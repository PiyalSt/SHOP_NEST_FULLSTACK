import React, { useRef } from "react";
import { FaRegHeart } from "react-icons/fa";
import { MdOutlineStar } from "react-icons/md";
import ProductCard from "../components/ProductCard";

// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const ProductDetails = () => {
  const swiperButtonRef = useRef();

  return (
    <div className="w-full px-30 py-4">
      <div className="py-8">
        <span className="text-sm text-text-secondary">
          Home / Electronics / Headphones
        </span>
      </div>
      <div className="w-full flex gap-12">
        <div className="w-1/2 space-y-4">
          <div className="w-full bg-amber-200 h-100 rounded-md shadow"></div>
          <div className="flex gap-4">
            <div className="w-full h-30 bg-red-400 rounded-md shadow"></div>
            <div className="w-full h-30 bg-orange-400 rounded-md shadow"></div>
            <div className="w-full h-30 bg-yellow-400 rounded-md shadow"></div>
            <div className="w-full h-30 bg-blue-400 rounded-md shadow"></div>
          </div>
        </div>
        <div className="w-1/2 space-y-5">
          <div className="flex items-center gap-4">
            <h4 className="text-sm font-semibold text-brand-secondary">
              SONIX
            </h4>
            <div className="py-2 px-4 rounded-md bg-green-400 text-white text-sm font-bold">
              In Stock
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-4xl font-bold text-text-primary">
              Wireless Noise-Cancelling Headphones
            </h2>
            <div className="flex items-center gap-2">
              <div className="flex text-brand-accent">
                <MdOutlineStar />
                <MdOutlineStar />
                <MdOutlineStar />
                <MdOutlineStar />
                <MdOutlineStar />
              </div>
              <h2 className="text-sm text-text-primary font-bold">4.8</h2>
              <h4 className="text-sm font-bold text-text-secondary">
                {" "}
                326 reviews - 1.2k sold
              </h4>
            </div>
            <div className="flex items-center gap-6">
              <h2 className="text-2xl font-bold text-text-primary">$149.00</h2>
              <h4 className="text-lg line-through text-red-500 font-bold">
                $186.00
              </h4>
              <div className="py-2 px-4 rounded-md bg-brand-accent text-white font-bold text-xs">
                Save 20%
              </div>
            </div>
            <div className="text-sm text-text-secondary font-medium">
              Immersive sound with adaptive noise cancellation, 40-hour battery
              life and ultra-soft memory-foam ear cushions. Multipoint Bluetooth
              5.3 lets you switch between devices instantly.
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-text-primary">
              Color: Midnight Black
            </h2>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-amber-400 border-4 border-white outline-2 outline-border cursor-pointer transition-all duration-300 hover:outline-brand-primary"></div>
              <div className="w-8 h-8 rounded-full bg-purple-400 border-4 border-white outline-2 outline-border cursor-pointer transition-all duration-300 hover:outline-brand-primary"></div>
              <div className="w-8 h-8 rounded-full bg-red-400 border-4 border-white outline-2 outline-border cursor-pointer transition-all duration-300 hover:outline-brand-primary"></div>
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-text-primary">Editon</h2>
            <div className="flex gap-4">
              <div className="py-2 px-4 rounded-md border-2 border-border text-sm text-text-primary font-bold hover:border-brand-primary hover:text-brand-primary cursor-pointer transition-all duration-300">
                Standard
              </div>
              <div className="py-2 px-4 rounded-md border-2 border-border text-sm text-text-primary font-bold hover:border-brand-primary hover:text-brand-primary cursor-pointer transition-all duration-300">
                Standard
              </div>
              <div className="py-2 px-4 rounded-md border-2 border-border text-sm text-text-primary font-bold hover:border-brand-primary hover:text-brand-primary cursor-pointer transition-all duration-300">
                Standard
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="w-full py-2 font-semibold text-white text-sm bg-brand-primary rounded-md cursor-pointer active:scale-95 transition-all duration-300">
              Add to Cart
            </button>
            <button className="w-full py-2 font-semibold text-white text-sm bg-brand-accent flex justify-center items-center gap-3 rounded-md cursor-pointer active:scale-95 transition-all duration-300">
              <FaRegHeart />
              Wishlist
            </button>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-text-secondary font-medium">
              ✓ Free delivery on orders over $50 · 2–4 business days
            </p>
            <p className="text-sm text-text-secondary font-medium">
              ✓ 30-day easy returns
            </p>
            <p className="text-sm text-text-secondary font-medium">
              ✓ Cash on Delivery, bKash and Nagad accepted
            </p>
          </div>
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-4 py-12">
        <h2 className="text-text-primary text-lg font-semibold">
          Specifications
        </h2>
        <div className="border-2 border-border rounded-md">
          <div className="w-full grid grid-cols-2 py-4 px-6 bg-bg-secondary">
            <div className="text-sm text-text-primary">Battery Life</div>
            <div className="text-sm text-text-primary">
              Up to 40 hours (ANC off)
            </div>
          </div>
          <div className="w-full grid grid-cols-2 py-4 px-6 bg-white">
            <div className="text-sm text-text-primary">Connectivity</div>
            <div className="text-sm text-text-primary">
              Bluetooth 5.3, 3.5mm wired
            </div>
          </div>
          <div className="w-full grid grid-cols-2 py-4 px-6 bg-bg-secondary">
            <div className="text-sm text-text-primary">Noise cancellation</div>
            <div className="text-sm text-text-primary">
              Adaptive ANC, 3 modes
            </div>
          </div>
          <div className="w-full grid grid-cols-2 py-4 px-6 bg-white">
            <div className="text-sm text-text-primary">Weight</div>
            <div className="text-sm text-text-primary">254 g</div>
          </div>
          <div className="w-full grid grid-cols-2 py-4 px-6 bg-bg-secondary">
            <div className="text-sm text-text-primary">Warranty</div>
            <div className="text-sm text-text-primary">
              1 year manufacturer warranty
            </div>
          </div>
        </div>
      </div>

      {/* You Like also */}
      <div className="space-y-4 relative">
        <h2 className="text-lg text-text-primary font-semibold">
          You may also like
        </h2>
        <Swiper
          spaceBetween={20}
          slidesPerView={4}
          onSwiper={(swiper) => {
            swiperButtonRef.current = swiper;
          }}
        >
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
          <SwiperSlide>
            <ProductCard />
          </SwiperSlide>
        </Swiper>
        <div className="absolute top-1 z-50 right-0 flex items-center gap-4">
          <button
            onClick={() => swiperButtonRef.current?.slidePrev()}
            className="w-7 h-7 bg-brand-accent text-white flex items-center justify-center rounded-full cursor-pointer active:scale-95"
          >
            <IoIosArrowBack className="text-xl mr-1" />
          </button>
          <button
            onClick={() => swiperButtonRef.current?.slideNext()}
            className="w-7 h-7 bg-brand-accent text-white flex items-center justify-center rounded-full cursor-pointer active:scale-95"
          >
            <IoIosArrowForward className="text-xl" />
          </button>
        </div>
        <div className="w-full flex items-center justify-center py-10">
          <button className="py-2 px-8 bg-brand-accent text-white font-semibold rounded-full active:scale-95 transition-all duration-300 cursor-pointer">
            View More
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
