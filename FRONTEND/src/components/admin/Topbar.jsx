import React from "react";

const Topbar = () => {
  return (
    <div className="w-full flex items-center justify-between py-4 px-8 bg-white shadow">
      <div className="text-sm text-text-secondary font-semibold">
        Admin / <span className="text-text-primary">Dashboard Overview</span>
      </div>
      <div className="flex items-center gap-4">
        <div>
          <input
            className="w-full py-2 px-4 border-2 border-border outline-0 rounded-full text-sm"
            type="text"
            placeholder="Search orders, products, customers"
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-bg-secondary rounded-full flex items-center justify-center text-sm">
            MP
          </div>
          <div>
            <h2 className="text-sm text-text-primary font-semibold">
              Mr Piyal
            </h2>
            <p className="text-xs text-text-secondary font-semibold">
              Super Admin
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
