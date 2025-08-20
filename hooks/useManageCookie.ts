import { useLoaderData } from "@remix-run/react";
import { Cookies } from "react-cookie";
import { loader } from "~/routes/_index";

export const useManageCookie = () => {
  const { isProducation } = useLoaderData<typeof loader>();

  const cookies = new Cookies();
  const setCookie = (key: string, value: any) =>
    cookies.set(key, value, {
      secure: isProducation,
      path: "/",
    });

  const getCookie = (key: string) => cookies.get(key);

  return { setCookie, getCookie };
};
