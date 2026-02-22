import axiosInstance from "./axios";

export const loginUser = async (data) => {
  const res = await axiosInstance.post("/auth/login", data);
  return res.data;
};

export const registerUser = async (data) => {
  const res = await axiosInstance.post("/auth/register", data);
  return res.data;
};

export const forgotPasswordApi = async (username) => {
  const res = await axiosInstance.post("/auth/forgot-password", { username });
  return res.data;
};

export const resetPasswordApi = async ({ token, newPassword }) => {
  const res = await axiosInstance.post("/auth/reset-password", {
    resetPasswordToken: token,
    newPassword,
  });
  return res.data;
};
