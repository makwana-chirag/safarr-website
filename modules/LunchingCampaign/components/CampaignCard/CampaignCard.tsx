import { ReactNode } from "react";

import "./campaignCard.scss";
import classNames from "classnames";
interface CampaignCard {
  children?: ReactNode;
  isSuccessCard?: boolean;
}
export const CampaignCard = ({
  children,
  isSuccessCard = false,
}: CampaignCard) => {
  const imageUrl = isSuccessCard
    ? "images/campaign/safarr-small-vertical-logo.svg"
    : "images/campaign/safarr-logo-vertical.svg";

  return (
    <div
      id="campaignCard"
      className={classNames(
        "m-0 border-0 flex justify-center mx-2 md:m-0",
        isSuccessCard
          ? "md:py-[50px] lg:pt-[85px] lg:pb-[90px] py-[20px]"
          : "pt-[14px]  md:pb-8 pb-[14px] "
      )}
    >
      <div
        className={classNames(
          "w-full flex ",
          "md:justify-center",
          isSuccessCard
            ? "max-w-[682px] h-[270px] lg:transform lg:-translate-x-[100px] ticket-bg-success"
            : "xl:max-w-[885px] lg:max-w-[846px] h-[390px] sm:h-[340px] ticket-bg"
        )}
      >
        <div
          className={classNames(
            "flex justify-center items-center w-[18%] vertical-logo",
            isSuccessCard ? "h-[255px]" : "sm:h-[325px] h-[255px]"
          )}
        >
          <img src={imageUrl} alt="Safarr Logo" className="hidden lg:block" />
        </div>
        <div
          className={classNames(
            "flex justify-center items-center md:w-[80%] w-full",
            isSuccessCard
              ? "h-[255px] md:p-[15px] p-[10px]"
              : "sm:h-[325px] h-[255px] md:p-[35px] p-[10px]"
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
};
