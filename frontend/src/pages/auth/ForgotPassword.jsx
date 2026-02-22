import React, { useState } from "react";
import { useForgotPassword } from "../../hooks/useForgotPassword";
import { useNavigate, Link } from "react-router-dom";
import {
  KeyRound,
  User,
  ArrowLeft,
  SendHorizontal,
  Loader,
} from "lucide-react";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const { mutate, isPending } = useForgotPassword();

  function handleSubmit() {
    mutate(username, {
      onSuccess: (data) => {
        toast.success(data.message || "Verification successful!");
        navigate(`/reset-password/${data.resetToken}`);
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "Something went wrong");
      },
    });
  }

  return (
    <div className="min-h-screen w-full bg-[#f8fafc] flex items-center justify-center p-4">
      {/* Background Decorative Circles */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-50 blur-[120px]" />
      </div>

      <div className="w-full max-w-[440px]">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="bg-white p-4 rounded-3xl text-indigo-600 shadow-xl shadow-slate-200/50 mb-5 border border-slate-50">
            <KeyRound size={32} strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-800">
            Reset <span className="text-indigo-600">Password</span>
          </h1>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 flex flex-col space-y-6">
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
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 transition-all font-medium text-slate-700 placeholder:text-slate-300"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed text-sm"
              onClick={handleSubmit}
              disabled={isPending}
            >
              {isPending ? (
                <Loader size={24} className="animate-spin" />
              ) : (
                <>Verify Account</>
              )}
            </button>

            <Link
              to="/login"
              className="w-full py-3 flex items-center justify-center gap-2 text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
