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
          <div>
            <h2 className="font-semibold text-text-primary text-2xl">
              Shop by Categories
            </h2>
            <p className="font-medium text-text-secondary text-sm">
              Find exactly what you're looking for
            </p>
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
          <div>
            <h2 className="font-semibold text-text-primary text-2xl">
              Featured Products
            </h2>
            <p className="font-medium text-text-secondary text-sm">
              Hand-picked favourites from our top brands
            </p>
          </div>
          <button className="flex items-center gap-2 text-text-primary hover:text-brand-accent cursor-pointer transition-all duration-300">
            View all
            <FaArrowRight />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-4">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>
    </div>
  );
};

export default Homepage;
