import React, { useEffect, useState } from "react";
import { Loader, ShieldCheck, Trash2, UserCog } from "lucide-react";
import axiosInstance from "../../api/axios";
import Loading from "../../components/Loading";
import { toast } from "react-toastify";

const Users = () => {
  const [usersData, setUsersData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [deletingId, setDeletingId] = useState(null);

  async function getAllUsers() {
    try {
      setIsLoading(true);
      const response = await axiosInstance.get("/admin/users");
      setUsersData(response.data.users);
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteUser(userId) {
    try {
      setDeletingId(userId);
      await axiosInstance.delete(`/admin/user/${userId}`);
      await getAllUsers();
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    } finally {
      setDeletingId(null);
    }
  }

  async function changeUserRole(userId, currentRole) {
    const role = currentRole === "admin" ? "user" : "admin";
    try {
      await axiosInstance.put(`/admin/update-role/${userId}`, {
        newRole: role,
      });
      await getAllUsers();
    } catch (error) {
      console.log(error);
      if (error.status === 500) {
        toast.error("Internal server error. Please try again later.");
      }
    }
  }

  useEffect(() => {
    getAllUsers();
  }, []);

  if (isLoading) return <Loading />;

  return (
    <div className="flex flex-col h-fit max-h-[calc(100vh-2rem)] w-full max-w-3xl bg-white mt-4 rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-white shrink-0">
        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
          <UserCog className="text-indigo-600" size={20} />
          User Management
        </h2>
        <span className="text-xs font-bold bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-wider">
          Total Users: {usersData.length}
        </span>
      </div>

      <div className="flex-1 overflow-auto hide-scrollbar">
        <style>{`
          .hide-scrollbar::-webkit-scrollbar { display: none; }
          .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>

        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="sticky top-0 bg-white z-10 shadow-sm">
            <tr className="bg-slate-50/80 border-b border-slate-200">
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                Username
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                Role
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase">
                Registered On
              </th>
              <th className="px-6 py-4 text-[11px] font-black text-slate-400 uppercase text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 font-medium">
            {usersData.map((data, index) => {
              const isMainAdmin =
                data.username === "admin" && data.role === "admin";

              return (
                <tr
                  key={index}
                  className="hover:bg-slate-50/80 transition-all group"
                >
                  <td className="px-6 py-4 text-sm text-slate-700 font-bold">
                    {data.username}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      disabled={isMainAdmin}
                      onClick={() => changeUserRole(data._id, data.role)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-black transition-all border ${
                        isMainAdmin
                          ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                          : data.role === "admin"
                            ? "bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100 shadow-sm"
                            : "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100 shadow-sm"
                      }`}
                    >
                      <ShieldCheck size={14} strokeWidth={2.5} />
                      {data.role}
                    </button>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {new Date(data.createdAt).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-end">
                      <button
                        onClick={() => deleteUser(data._id)}
                        disabled={isMainAdmin}
                        className={`p-2 rounded-lg transition-all ${
                          isMainAdmin
                            ? "text-slate-200 cursor-not-allowed"
                            : "text-slate-400 hover:text-red-600 hover:bg-red-50"
                        }`}
                      >
                        {deletingId === data._id ? (
                          <Loader size={18} className="animate-spin" />
                        ) : (
                          <Trash2 size={18} />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {usersData.length === 0 && !isLoading && (
          <div className="py-20 text-center text-slate-400 italic">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default Users;
