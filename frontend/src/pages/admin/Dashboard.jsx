import React from "react";
import Sidebar from "../../components/Sidebar";
import { Outlet } from "react-router-dom";
const Dashboard = () => {
  return (
    <div className="w-full h-screen flex gap-2">
      <div className="w-64 h-screen border-r-2  border-gray-50 p-4 flex flex-col space-y-1">
        <Sidebar />
      </div>

      <div className="flex-1 pr-4">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;
