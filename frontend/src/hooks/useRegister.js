import { useMutation, useQueryClient } from "@tanstack/react-query";
import { registerUser } from "../api/auth";

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      queryClient.setQueryData(["authUser"], data.user);
    },
  });
};
