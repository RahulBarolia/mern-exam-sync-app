import React from "react";
import {
  GraduationCap,
  Users,
  FileSpreadsheet,
  Calendar,
  LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axios";
import { useQueryClient } from "@tanstack/react-query";

const Sidebar = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const username = localStorage.getItem("username") || "";
  const role = localStorage.getItem("role") || "";

  const handleLogout = async () => {
    try {
      const response = await axiosInstance.delete("/auth/logout");

      if (response.status === 200) {
        localStorage.clear();
        queryClient.clear();
        navigate("/login");
      }
    } catch (error) {
      console.error("Logout error:", error);
      localStorage.clear();
      queryClient.clear();
      navigate("/login");
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center p-3 rounded-xl transition-all duration-200 group ${
      isActive
        ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
        : "text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
    }`;

  return (
    <div className="flex flex-col h-screen bg-white p-4 w-64 border-r border-slate-100 fixed left-0 top-0">
      <div className="flex items-center space-x-3 px-2 mb-8 mt-2">
        <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-indigo-200 shadow-lg">
          <GraduationCap size={28} />
        </div>
        <span className="text-xl font-black tracking-tight text-slate-800">
          Exam<span className="text-indigo-600">Sync</span>
        </span>
      </div>

      <nav className="flex-1 space-y-2">
        <NavLink to="/admin/dashboard/users" className={navLinkClass}>
          <Users size={20} />
          <span className="ml-3 font-semibold">Manage Users</span>
        </NavLink>

        <NavLink to="/admin/dashboard/excel-files" className={navLinkClass}>
          <FileSpreadsheet size={20} />
          <span className="ml-3 font-semibold">Excel Files</span>
        </NavLink>

        <NavLink to="/admin/dashboard/exam-calendar" className={navLinkClass}>
          <Calendar size={20} />
          <span className="ml-3 font-semibold">Exam Calendar</span>
        </NavLink>
      </nav>

      <div className="mt-auto pt-4 border-t border-slate-100 space-y-4">
        <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
          <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold shadow-sm">
            {username.charAt(0).toUpperCase()}
          </div>
          <div className="leading-tight overflow-hidden">
            <p className="text-sm font-bold text-slate-800 truncate">
              {username}
            </p>
            <p className="text-[10px] font-bold text-indigo-500  tracking-tight">
              {role}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center p-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 font-bold group text-sm"
        >
          <LogOut
            size={20}
            className="group-hover:translate-x-1 transition-transform"
          />
          <span className="ml-3">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
