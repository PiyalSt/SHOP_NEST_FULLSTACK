import React, { useRef, useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";
import { FaDeleteLeft } from "react-icons/fa6";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoMdArrowRoundBack,
} from "react-icons/io";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import ProductCard from "../components/ProductCard";
import assets from "../assets/assets";
import { Link } from "react-router";

const ShoppingCart = () => {
  const swiperButtonRef = useRef();
  const [cartEmpty, setCartEmpty] = useState(true);

  if (cartEmpty) {
    return (
      <div>
        <div className="w-full px-30">
          <div className="flex items-end justify-between">
            <div className="py-10 space-y-2">
              <h4 className="text-sm text-text-secondary">
                Home / Shop / Shopping Cart
              </h4>
              <div className="space-y-1">
                <h2 className="text-4xl font-bold text-text-primary">
                  Shopping Cart
                </h2>
                <p className="text-sm text-text-secondary">
                  3 items in your cart
                </p>
              </div>
            </div>
            <Link to={"/shop"}>
              <button className="py-2 px-6 border-2 border-brand-accent text-brand-accent rounded-2xl cursor-pointer active:scale-95 transition-all flex items-center gap-2">
                <IoMdArrowRoundBack /> Continue Shopping
              </button>
            </Link>
          </div>

          <div className="w-full space-y-10 py-10">
            <div className="w-full border-2 border-border py-4 px-8">
              <div className="w-full grid grid-cols-4 items-center justify-items-center border-b-2 py-4 border-border">
                <h2 className="text-sm text-text-primary font-medium">
                  Product
                </h2>
                <h2 className="text-sm text-text-primary font-medium">
                  Quantity
                </h2>
                <h2 className="text-sm text-text-primary font-medium">Total</h2>
                <h2 className="text-sm text-text-primary font-medium">
                  Action
                </h2>
              </div>
              <div className="py-4 grid grid-cols-4 items-center justify-items-center border-b-2 border-border">
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-md bg-amber-200"></div>
                  <div>
                    <h4 className="text-xs text-text-secondary font-semibold">
                      SONIX
                    </h4>
                    <h2 className="text-sm text-text-primary font-semibold">
                      Wireless Noise-Cancelling Headphones
                    </h2>
                    <p className="text-sm text-text-primary font-semibold">
                      Color: Midnight Black - Standard
                    </p>
                    <p className="text-sm text-text-primary font-semibold">
                      $149.00 each
                    </p>
                  </div>
                </div>
                <div className="text-text-primary flex items-center gap-4 border-2 border-border py-1 px-3 rounded-md">
                  <FaPlus />
                  <div className="font-bold">0</div>
                  <FaMinus />
                </div>
                <div className="text-text-primary font-semibold">$149.00</div>
                <div>
                  <FaDeleteLeft className="text-2xl text-red-500 active:scale-95 cursor-pointer" />
                </div>
              </div>
              <div className="py-4 grid grid-cols-4 items-center justify-items-center border-b-2 border-border">
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-md bg-amber-200"></div>
                  <div>
                    <h4 className="text-xs text-text-secondary font-semibold">
                      SONIX
                    </h4>
                    <h2 className="text-sm text-text-primary font-semibold">
                      Wireless Noise-Cancelling Headphones
                    </h2>
                    <p className="text-sm text-text-primary font-semibold">
                      Color: Midnight Black - Standard
                    </p>
                    <p className="text-sm text-text-primary font-semibold">
                      $149.00 each
                    </p>
                  </div>
                </div>
                <div className="text-text-primary flex items-center gap-4 border-2 border-border py-1 px-3 rounded-md">
                  <FaPlus />
                  <div className="font-bold">0</div>
                  <FaMinus />
                </div>
                <div className="text-text-primary font-semibold">$149.00</div>
                <div>
                  <FaDeleteLeft className="text-2xl text-red-500 active:scale-95 cursor-pointer" />
                </div>
              </div>
              <div className="py-4 grid grid-cols-4 items-center justify-items-center border-b-2 border-border">
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-md bg-amber-200"></div>
                  <div>
                    <h4 className="text-xs text-text-secondary font-semibold">
                      SONIX
                    </h4>
                    <h2 className="text-sm text-text-primary font-semibold">
                      Wireless Noise-Cancelling Headphones
                    </h2>
                    <p className="text-sm text-text-primary font-semibold">
                      Color: Midnight Black - Standard
                    </p>
                    <p className="text-sm text-text-primary font-semibold">
                      $149.00 each
                    </p>
                  </div>
                </div>
                <div className="text-text-primary flex items-center gap-4 border-2 border-border py-1 px-3 rounded-md">
                  <FaPlus />
                  <div className="font-bold">0</div>
                  <FaMinus />
                </div>
                <div className="text-text-primary font-semibold">$149.00</div>
                <div>
                  <FaDeleteLeft className="text-2xl text-red-500 active:scale-95 cursor-pointer" />
                </div>
              </div>
            </div>
            <div className="w-full flex items-start justify-between gap-10">
              <div className="w-full bg-bg-secondary py-6 px-8 rounded-md space-y-10">
                <div className="w-full flex items-center justify-between">
                  <div className="">
                    <h2 className="text-lg font-semibold text-text-primary">
                      Have a coupon code?
                    </h2>
                    <p className="text-sm text-text-secondary">
                      Enter it here to apply your discount
                    </p>
                  </div>
                  <div className="space-x-4">
                    <input
                      className="py-2 px-4 border-2 border-border outline-0 rounded-md uppercase text-text-primary font-medium bg-white"
                      type="text"
                      placeholder="NEST10"
                    />
                    <button className="py-2 px-6 bg-brand-accent rounded-md text-white font-medium active:scale-95 cursor-pointer">
                      Apply
                    </button>
                  </div>
                </div>
                <p className="text-center text-sm text-green-400">
                  ✓ Coupon NEST10 applied — 10% off
                </p>
              </div>
              <div className="border-2 border-border py-4 px-8 space-y-4">
                <h2 className="text-text-primary text-lg font-medium">
                  Order Summary
                </h2>
                <div className="space-y-2 border-b-2 border-border pb-4">
                  <div className="flex justify-between">
                    <h2 className="text-text-secondary text-sm">
                      Subtotal (4 items)
                    </h2>
                    <h2 className="text-sm text-text-primary font-semibold">
                      $351.00
                    </h2>
                  </div>
                  <div className="flex justify-between">
                    <h2 className="text-text-secondary text-sm">Shipping</h2>
                    <h2 className="text-sm text-green-400 font-semibold">
                      Free
                    </h2>
                  </div>
                  <div className="flex justify-between">
                    <h2 className="text-text-secondary text-sm">
                      Discount (NEST10)
                    </h2>
                    <h2 className="text-sm text-green-400 font-semibold">
                      - $31.00
                    </h2>
                  </div>
                </div>
                <div className="flex justify-between">
                  <h2 className="text-xl text-text-primary font-bold">Total</h2>
                  <h2 className="text-2xl text-text-primary font-bold">
                    $320.00
                  </h2>
                </div>
                <div>
                  <button className="w-full py-3 bg-brand-accent text-white font-bold rounded-full cursor-pointer transition-all active:scale-95">
                    Proceed to Checkout
                  </button>
                </div>
                <div>
                  <p className="text-sm text-text-secondary text-center">
                    Secure checkout · Cash on Delivery, bKash, Nagad & Cards
                    accepted
                  </p>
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
              <Link
                to={"/shop"}
                className="w-full flex items-center justify-center py-10"
              >
                <button className="py-2 px-8 bg-brand-accent text-white font-semibold rounded-full active:scale-95 transition-all duration-300 cursor-pointer">
                  View More
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div>
        <div className="w-full px-30 py-12">
          <div className="w-full h-100 flex items-center justify-center flex-col gap-4">
            <img src={assets.emptyCart} alt="" />
            <div className="text-center">
              <h2 className="text-4xl font-bold text-text-primary">
                Your cart is empty
              </h2>
              <p className="text-sm text-text-secondary">
                Looks like you haven't added anything yet. Explore our latest
                products and find something you love.
              </p>
            </div>
            <div>
              <button className="py-2 px-6 rounded-md text-white font-medium bg-brand-accent active:scale-95 transition-all cursor-pointer">
                Start Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default ShoppingCart;
