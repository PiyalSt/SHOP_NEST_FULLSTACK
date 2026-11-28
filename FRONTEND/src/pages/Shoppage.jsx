import React from "react";
import ProductCard from "../components/ProductCard";

const Shoppage = () => {
  const categories = [
    { id: 1, category: "All" },
    { id: 2, category: "Electronics" },
    { id: 3, category: "Fashions" },
    { id: 4, category: "Home & Living" },
    { id: 5, category: "Beauty" },
    { id: 6, category: "Sports" },
    { id: 7, category: "Books" },
  ];
  const brands = [
    { id: 1, category: "Sonix" },
    { id: 2, category: "Beatz" },
    { id: 3, category: "Aura" },
    { id: 4, category: "Nova" },
  ];

  return (
    <div className="w-full px-30 py-8 space-y-10">
      <div className="w-full">
        <span className="text-xs text-text-secondary">Home / <span className="text-brand-accent">Shop</span></span>
        <div className="w-full flex items-end justify-between mt-2">
          <h2 className="text-4xl text-text-primary font-bold">Shop</h2>
          <div>
            <select className="py-2 px-4 border-2 border-border outline-0 rounded-md text-text-primary">
              <option value="">Relevance</option>
              <option value="">Price: Low to High</option>
              <option value="">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>
      <div className="w-full flex gap-4">
        <div className="w-1/4 h-fit py-8 px-6 border-2 border-border rounded-md space-y-6">
          <h2 className="text-xl font-semibold text-text-primary text-center">
            Filter
          </h2>
          {/* Category */}
          <div className="space-y-2">
            <h4 className="text-lg font-medium text-text-primary">Category</h4>
            <div className="space-y-1">
              {categories.map((category) => (
                <div key={category.id} className="flex items-center gap-2">
                  <input
                    className="w-3.5 h-3.5 rounded-md"
                    type="checkbox"
                    id={category.category}
                  />
                  <label
                    htmlFor={category.category}
                    className="text-text-primary text-sm cursor-pointer"
                  >
                    {category.category}
                  </label>
                </div>
              ))}
            </div>
          </div>
          
          {/* Brands */}
          <div className="space-y-2">
            <h4 className="text-lg font-medium text-text-primary">
              Brands
            </h4>
            <div className="space-y-1">
              {brands.map((brand) => (
                <div key={brand.id} className="flex items-center gap-2">
                  <input
                    className="w-3.5 h-3.5 rounded-md"
                    type="checkbox"
                    id={brand.category}
                  />
                  <label
                    htmlFor={brand.category}
                    className="text-text-primary text-sm cursor-pointer"
                  >
                    {brand.category}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <h4 className="text-lg font-medium text-text-primary">
              Price Range
            </h4>
            <div className="flex items-center gap-2">
              <div>
                <div className="text-center text-sm text-text-primary">Min</div>
                <input
                  className="w-full py-2 px-4 border border-border rounded-md"
                  type="number"
                  placeholder="$ 0"
                />
              </div>
              <h2 className="text-sm text-text-primary mt-4">To</h2>
              <div>
                <div className="text-center text-sm text-text-primary">Max</div>
                <input
                  className="w-full py-2 px-4 border border-border rounded-md"
                  type="number"
                  placeholder="$ 0"
                />
              </div>
            </div>
          </div>

          {/* Reset Buttons */}
          <div>
            <button className="w-full py-2 bg-brand-accent text-white rounded-md transition-all duration-300 active:scale-95 cursor-pointer">Clear All</button>
          </div>
        </div>

        {/* Products Cards */}
        <div className="flex-1 w-full grid grid-cols-3 gap-3">
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </div>
    </div>
  );
};

export default Shoppage;
