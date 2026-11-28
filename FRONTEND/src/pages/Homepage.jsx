// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import assets from "../assets/assets";

// import required modules
import { Pagination, Autoplay } from "swiper/modules";
import { FaArrowRight } from "react-icons/fa";
import ProductCard from "../components/ProductCard";

const Homepage = () => {
  return (
    <div>
      {/* Slider */}
      <div className="w-full px-30 pb-12 pt-8">
        <Swiper
          spaceBetween={50}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
          pagination={true}
          autoplay={true}
          modules={[Pagination, Autoplay]}
          loop={true}
        >
          <SwiperSlide>
            <div className="w-full h-110 rounded-md">
              <img
                className="w-full h-full rounded-md cursor-pointer"
                src={assets.banner_01}
                alt=""
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full h-110 rounded-md">
              <img
                className="w-full h-full rounded-md cursor-pointer"
                src={assets.banner_02}
                alt=""
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* Category */}
      <div className="w-full px-30 py-8 space-y-8">
        <div className="w-full flex items-end justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-10 rounded-md bg-brand-accent"></div>
            <div>
              <h2 className="font-semibold text-text-primary text-2xl">
                Shop by Categories
              </h2>
              <p className="font-medium text-text-secondary text-sm">
                Find exactly what you're looking for
              </p>
            </div>
          </div>
          <div>
            <button className="flex items-center gap-2 text-text-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
              View all
              <FaArrowRight />
            </button>
          </div>
        </div>
        <div className="w-full flex gap-5">
          <div className="w-full flex flex-col items-center gap-2 py-6 px-3 border-2 border-border rounded-md hover:border-brand-accent cursor-pointer transition-all duration-300">
            <div className="w-20 h-20 rounded-full bg-amber-200"></div>
            <h2 className="text-text-primary font-semibold text-lg">
              Electronics
            </h2>
            <p className="text-text-secondary">120+ items</p>
          </div>
          <div className="w-full flex flex-col items-center gap-2 py-6 px-3 border-2 border-border rounded-md hover:border-brand-accent cursor-pointer transition-all duration-300">
            <div className="w-20 h-20 rounded-full bg-blue-200"></div>
            <h2 className="text-text-primary font-semibold text-lg">Fashion</h2>
            <p className="text-text-secondary">120+ items</p>
          </div>
          <div className="w-full flex flex-col items-center gap-2 py-6 px-3 border-2 border-border rounded-md hover:border-brand-accent cursor-pointer transition-all duration-300">
            <div className="w-20 h-20 rounded-full bg-orange-200"></div>
            <h2 className="text-text-primary font-semibold text-lg">
              Home & Living
            </h2>
            <p className="text-text-secondary">120+ items</p>
          </div>
          <div className="w-full flex flex-col items-center gap-2 py-6 px-3 border-2 border-border rounded-md hover:border-brand-accent cursor-pointer transition-all duration-300">
            <div className="w-20 h-20 rounded-full bg-pink-200"></div>
            <h2 className="text-text-primary font-semibold text-lg">Beauty</h2>
            <p className="text-text-secondary">120+ items</p>
          </div>
          <div className="w-full flex flex-col items-center gap-2 py-6 px-3 border-2 border-border rounded-md hover:border-brand-accent cursor-pointer transition-all duration-300">
            <div className="w-20 h-20 rounded-full bg-sky-200"></div>
            <h2 className="text-text-primary font-semibold text-lg">Sports</h2>
            <p className="text-text-secondary">120+ items</p>
          </div>
          <div className="w-full flex flex-col items-center gap-2 py-6 px-3 border-2 border-border rounded-md hover:border-brand-accent cursor-pointer transition-all duration-300">
            <div className="w-20 h-20 rounded-full bg-red-200"></div>
            <h2 className="text-text-primary font-semibold text-lg">Books</h2>
            <p className="text-text-secondary">120+ items</p>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="w-full px-30 py-8 space-y-8">
        <div className="w-full flex items-end justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-10 rounded-md bg-brand-accent"></div>
            <div>
              <h2 className="font-semibold text-text-primary text-2xl">
                Featured Products
              </h2>
              <p className="font-medium text-text-secondary text-sm">
                Hand-picked favourites from our top brands
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-text-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            View all
            <FaArrowRight />
          </button>
        </div>

        {/* Product Card */}
        <div className="grid grid-cols-4 gap-4">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>

      {/* Promotion Banner */}
      <div className="w-full h-100 px-30 py-12 rounded-md overflow-hidden">
        <img
          className="w-full h-full rounded-md shadow-md hover:scale-105 transition-all duration-300 cursor-pointer"
          src={assets.discount_banner}
          alt=""
        />
      </div>

      {/* Best Sellers */}
      <div className="w-full px-30 py-8 space-y-8">
        <div className="w-full flex items-end justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-10 rounded-md bg-brand-accent"></div>
            <div>
              <h2 className="font-semibold text-text-primary text-2xl">
                Best Sellers
              </h2>
              <p className="font-medium text-text-secondary text-sm">
                What everyone is buying right now
              </p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-text-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            View all
            <FaArrowRight />
          </button>
        </div>

        {/* Product Card */}
        <div className="grid grid-cols-4 gap-4">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>

      {/* Brands */}
      <div className="w-full px-30 py-12">
        <div className="w-full px-10 py-12 text-center space-y-10 border-2 border-border rounded-md bg-bg-secondary">
          <h4 className="text-text-secondary text-sm font-medium">
            TRUSTED BRANDS WE CARRY
          </h4>
          <div className="w-full flex items-center justify-between">
            <h2 className="text-xl font-bold text-text-secondary">SONIX</h2>
            <h2 className="text-xl font-bold text-text-secondary">URBANFIT</h2>
            <h2 className="text-xl font-bold text-text-secondary">LUMA</h2>
            <h2 className="text-xl font-bold text-text-secondary">AERO</h2>
            <h2 className="text-xl font-bold text-text-secondary">PURA</h2>
            <h2 className="text-xl font-bold text-text-secondary">NOVA</h2>
          </div>
        </div>
      </div>

      {/* Shopper Lovers */}
      <div className="w-full px-30 py-12 space-y-8">
        <h2 className="text-center font-bold text-2xl">Loved by shoppers</h2>
        <div className="w-full flex gap-4">
          <div className="w-full py-8 px-6 bg-bg-secondary rounded-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-200"></div>
              <div>
                <h2 className="text-sm font-semibold">Piyal Hasan</h2>
                <p className="text-xs text-text-secondary">
                  Gazipur - Verified Buyer
                </p>
              </div>
            </div>
            <p className="text-sm text-text-primary">
              Fast delivery and the packaging was excellent. The headphones
              sound even better than expected.
            </p>
          </div>
          <div className="w-full py-8 px-6 bg-bg-secondary rounded-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-200"></div>
              <div>
                <h2 className="text-sm font-semibold">Piyal Hasan</h2>
                <p className="text-xs text-text-secondary">
                  Gazipur - Verified Buyer
                </p>
              </div>
            </div>
            <p className="text-sm text-text-primary">
              Fast delivery and the packaging was excellent. The headphones
              sound even better than expected.
            </p>
          </div>
          <div className="w-full py-8 px-6 bg-bg-secondary rounded-md space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-200"></div>
              <div>
                <h2 className="text-sm font-semibold">Piyal Hasan</h2>
                <p className="text-xs text-text-secondary">
                  Gazipur - Verified Buyer
                </p>
              </div>
            </div>
            <p className="text-sm text-text-primary">
              Fast delivery and the packaging was excellent. The headphones
              sound even better than expected.
            </p>
          </div>
        </div>
      </div>

      {/* Get Email */}
      <div className="w-full px-30 py-14 bg-brand-primary flex items-center justify-between">
        <div className="w-1/2 space-y-1">
          <h2 className="text-2xl font-bold text-white">
            Get 10% off your first order
          </h2>
          <p className="text-sm text-text-secondary">
            Subscribe for exclusive deals, new arrivals and style tips.
          </p>
        </div>
        <div className="space-x-4">
          <input
            className="min-w-100 py-2 px-4 border-2 border-border rounded-md bg-bg-secondary outline-0 text-sm text-text-primary"
            type="text"
            placeholder="Enter your email address..."
          />
          <button className="py-2 px-6 bg-brand-accent text-white rounded-md cursor-pointer active:scale-95 transition-all duration-300">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
