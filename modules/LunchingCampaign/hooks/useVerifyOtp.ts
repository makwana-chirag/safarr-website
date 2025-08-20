import { useLoaderData, useNavigate, useRevalidator } from "@remix-run/react";
import { useMutation } from "@tanstack/react-query";
import { Toaster, ToasterType } from "components/Toaster/Toaster";
import { loader } from "~/routes/_index";
import { status, successCard } from "../components/constant";
import { useManageCookie } from "hooks/useManageCookie";
import { cookieKeys } from "utils/constant";
import { routes } from "utils/route";

export const useVerifyOtp = () => {
  const { apiBaseUrl } = useLoaderData<typeof loader>();
  const { setCookie } = useManageCookie();
  const revalidator = useRevalidator();
  const navigate = useNavigate();

  const {
    data: verifyOtpData,
    mutate: verifyOtp,
    isSuccess: verifyOtpSuccess,
    isPending: verifyOtpPending,
    isError: verifyOtpError,
  } = useMutation({
    mutationFn: ({
      data,
    }: {
      data: {
        encryptedData: string;
        encryptedKey: string;
        iv: string;
      };
    }) =>
      fetch(`${apiBaseUrl}/user/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      }).then((res) => res.json()),
    onSuccess: (data) => {
      if (data.status === status.error) {
        return Toaster(ToasterType.error, data.message);
      }

      const { accessToken, refreshToken } = data.data;
      setCookie(cookieKeys.accessToken, accessToken);
      setCookie(cookieKeys.refreshToken, refreshToken);
      navigate(routes.refetch, { replace: true });
      revalidator.revalidate();
      Toaster(ToasterType.success, successCard.otpVerified);
    },
  });

  return {
    verifyOtpData: verifyOtpData?.data,
    verifyOtpPending,
    verifyOtpError,
    verifyOtp,
    verifyOtpSuccess,
  };
};
