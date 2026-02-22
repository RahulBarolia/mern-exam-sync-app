import { useMutation } from "@tanstack/react-query";
import { resetPasswordApi } from "../api/auth";

export const useResetPassword = () => {
  return useMutation({
    mutationFn: resetPasswordApi,
  });
};
