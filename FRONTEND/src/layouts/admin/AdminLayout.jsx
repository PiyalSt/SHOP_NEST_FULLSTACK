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
      <div className="w-full h-screen overflow-hidden bg-bg-secondary">
        <div className="w-full">
          {/* Topbar */}
          <Topbar />
        </div>
        <div className="w-full h-screen">
          {/* Outlet */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
