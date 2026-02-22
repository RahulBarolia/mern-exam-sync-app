import { useMutation, useQueryClient } from "@tanstack/react-query";
import { loginUser } from "../api/auth";

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginUser,

    onSuccess: (data) => {
      queryClient.setQueryData(["authUser"], data.user);
    },
  });
};
