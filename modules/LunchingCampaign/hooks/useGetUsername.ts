import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../components/constant";
import { useLoaderData } from "@remix-run/react";
import { loader } from "~/routes/_index";

export const useGetUsername = (username: string) => {
  const { apiBaseUrl } = useLoaderData<typeof loader>();

  const fetchUsername = async () => {
    const response = await fetch(
      `${apiBaseUrl}/user/check-username?username=${username}`
    );

    return response.json();
  };

  const {
    data: usernameData,
    isLoading: usernameLoading,
    refetch: getUsername,
    isSuccess: usernameSuccess,
    isFetching: usernameRefetching,
  } = useQuery({
    queryKey: [queryKeys.getUsername, username],
    queryFn: fetchUsername,

    enabled: false,
    gcTime: 0,
  });

  return {
    usernameData: usernameData?.data,
    usernameLoading,
    getUsername,
    usernameRefetching,
    usernameSuccess,
  };
};
