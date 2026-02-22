import React, { useState } from "react";
import { useLogin } from "../../hooks/useLogin";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, Lock, User, ArrowRight, Loader } from "lucide-react";
import { toast } from "react-toastify";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { mutate, isPending } = useLogin();

  function handleLogin() {
    mutate(
      { username, password },
      {
        onSuccess: (data) => {
          toast.success(data.message || "Login successful");

          if (data.user.role === "admin") {
            localStorage.setItem("username", data.user.username);
            localStorage.setItem("role", data.user.role);

            navigate("/admin/dashboard");
          } else {
            localStorage.setItem("username", data.user.username);
            localStorage.setItem("role", data.user.role);
            navigate("/user/dashboard");
          }
        },
        onError: (err) => {
          toast.error(err.response?.data?.message || "Login failed");
        },
      },
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex items-center justify-center p-4">
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50 blur-[120px]" />
      </div>

      <div className="w-full max-w-[440px]">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-indigo-600 p-3 rounded-2xl text-white shadow-xl shadow-indigo-200 mb-4">
            <GraduationCap size={32} />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800">
            Exam<span className="text-indigo-600">Sync</span>
          </h1>
          <p className="text-slate-500 font-medium mt-2">
            Welcome back! Please login to continue.
          </p>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/60 border border-slate-100 flex flex-col space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
              Username
            </label>
            <div className="relative group">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"
                size={20}
              />
              <input
                type="text"
                placeholder="username"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all font-medium text-slate-700 placeholder:text-slate-300"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-1">
                Password
              </label>
              <Link
                to="/forgot-password"
                size="sm"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative group">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors"
                size={20}
              />
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all font-medium text-slate-700 placeholder:text-slate-300"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
            onClick={handleLogin}
            disabled={isPending}
          >
            {isPending ? (
              <Loader size={24} className="animate-spin" />
            ) : (
              <>Sign In</>
            )}
          </button>

          <p className="text-center text-sm font-semibold text-slate-500">
            New here?{" "}
            <Link
              to="/register"
              className="text-indigo-600 hover:text-indigo-700 underline underline-offset-4"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
