import React from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, UserCircle } from "lucide-react";
import axiosInstance from "../../api/axios";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

const Home = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const username = localStorage.getItem("username") || "User";
  const role = localStorage.getItem("role") || "Student";
  const [isLogoutLoading, setIsLogoutLogout] = useState(false);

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

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/60 border border-slate-100 text-center">
        <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <UserCircle size={48} strokeWidth={1.5} />
        </div>

        <h1 className="text-3xl font-black text-slate-800">
          Welcome{" "}
          <span className="text-indigo-600 capitalize ml-2">{username}</span>
        </h1>

        <div className="mt-10">
          <button
            onClick={handleLogout}
            className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-red-100 transition-all group"
          >
            <LogOut
              size={20}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
