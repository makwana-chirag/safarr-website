import { useLoaderData } from "@remix-run/react";
import { useMutation } from "@tanstack/react-query";
import { Toaster, ToasterType } from "components/Toaster/Toaster";
import { useManageCookie } from "hooks/useManageCookie";
import { cookieKeys } from "utils/constant";
import { loader } from "~/routes/_index";
import { errorMessages } from "../components/constant";

export const useDownloadCard = () => {
  const { apiBaseUrl } = useLoaderData<typeof loader>();

  const { getCookie } = useManageCookie();

  const accessToken = getCookie(cookieKeys.accessToken);

  const {
    data: downloadCardData,
    mutate: downloadCard,
    isSuccess: downloadCardSuccess,
    isPending: downloadCardPending,
  } = useMutation({
    mutationFn: async () => {
      const response = await fetch(`${apiBaseUrl}/user/download-image`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        Toaster(ToasterType.error, errorMessages.imageDownloadFailed);
      }

      return response.blob();
    },
    onSuccess: (blob) => {
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "safarr-username.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    },
  });

  return {
    downloadCardData: downloadCardData?.data,
    downloadCardPending,
    downloadCard,
    downloadCardSuccess,
  };
};
