import { useLoaderData } from "@remix-run/react";
import { useMutation } from "@tanstack/react-query";
import { loader } from "~/routes/_index";
import { informationMessages, status } from "../components/constant";
import { Toaster, ToasterType } from "components/Toaster/Toaster";

export const useSendOtp = () => {
  const { apiBaseUrl, isProduction } = useLoaderData<typeof loader>();

  const {
    data: sendOtpData,
    mutate: sendOtp,
    isSuccess: sendOtpSuccess,
    isPending: sendOtpPending,
  } = useMutation({
    mutationFn: ({
      username,
      phoneNumber,
      language,
    }: {
      username: string;
      phoneNumber: string;
      language: string;
    }) =>
      fetch(`${apiBaseUrl}/user/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, phone: phoneNumber, language }),
      }).then((res) => res.json()),

    onSuccess: (data) => {
      if (data.status === status.error) {
        Toaster(ToasterType.error, data.message);
      }
      if (data.status === status.success) {
        // will remove this line once testing it done
        const Otp = data.data.otp || "";
        Toaster(
          ToasterType.info,
          isProduction
            ? informationMessages.optSend
            : `${informationMessages.optSend} OTP:${Otp}`
        );
      }
    },
  });

  return {
    sendOtpData: sendOtpData?.data,
    sendOtpPending,
    sendOtp,
    sendOtpSuccess,
  };
};
