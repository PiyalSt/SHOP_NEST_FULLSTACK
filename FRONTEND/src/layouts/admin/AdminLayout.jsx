import React from "react";
import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import { Outlet } from "react-router";

const AdminLayout = () => {
  return (
    <div className="w-full flex">
      <div className="">
        {/* Sidebar */}
        <Sidebar />
      </div>
      <div className="w-full bg-bg-secondary">
        <div className="w-full">
          {/* Topbar */}
          <Topbar />
        </div>
        <div>
          {/* Outlet */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
