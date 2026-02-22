import axiosInstance from "../api/axios";
import { useQuery } from "@tanstack/react-query";

const checkAuth = async () => {
  try {
    const response = await axiosInstance.get("/auth/check-auth");
    console.log("Response from check-auth", response.data);
    return response.data;
  } catch (error) {
    console.log("Error in checkAuth", error);
    throw error;
  }
};

export const useAuth = () => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["checkAuth"],
    queryFn: checkAuth,
    retry: false,
  });
  return { data, error, isLoading };
};
