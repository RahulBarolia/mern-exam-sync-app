import { useMutation } from "@tanstack/react-query";
import { forgotPasswordApi } from "../api/auth";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPasswordApi,
  });
};
