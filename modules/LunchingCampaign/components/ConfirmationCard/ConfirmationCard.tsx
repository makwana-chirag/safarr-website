import { Typography } from "components/Typography";
import "./confirmationCard.scss";
import { usernameInput } from "../constant";
import { WelcomeCard } from "../WelcomeCard";
import { attachCounteryCode, confirmationMsg } from "utils/helper";
import { useDownloadCard } from "modules/LunchingCampaign/hooks/useDownloadCard";
import { useState } from "react";
import { Tooltip } from "components/Tooltip";

interface ConfirmationCardProps {
  username: string;
  phoneNumber: string;
}
export const ConfirmationCard = ({
  username,
  phoneNumber,
}: ConfirmationCardProps) => {
  const [isCopied, setIsCopied] = useState(false);

  const copyTextToClipboard = async (text: string) => {
    if ("clipboard" in navigator) {
      return navigator.clipboard.writeText(text);
    }
  };

  const handleCopyText = () => {
    copyTextToClipboard(username).then(() => {
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 900);
    });
  };

  const { downloadCard, downloadCardPending } = useDownloadCard();
  const handleDownloadClick = () => {
    downloadCard();
  };

  const formattedPhoneNumber = attachCounteryCode(phoneNumber);
  return (
    <>
      <div className="flex justify-center w-full lg:content-start flex-col lg:items-start items-center gap-3 relative">
        <div className="flex justify-center flex-col items-center gap-3">
          <div className="flex flex-col justify-center items-center text-center">
            <Typography
              tag="h1"
              className="bg-text-gradient bg-clip-text text-transparent font-semibold text-4xl !m-0 mb-1 leading-[54px] flex gap-3 justify-center items-center"
            >
              {username}
              <Tooltip
                extraClass="mb-[40px]"
                title={isCopied ? "Copied!" : "Copy"}
              >
                <button className="bg-transparent" onClick={handleCopyText}>
                  <img
                    className="w-[28px] h-[28px] cursor-pointer"
                    src="images/campaign/copyIcon.svg"
                    alt="Copy icon"
                  />
                </button>
              </Tooltip>
            </Typography>
            <Typography
              tag="span"
              className="font-light leading-[24px] text-base text-grey-50"
            >
              {usernameInput.ownershipConfirmation}
            </Typography>
          </div>
          <button
            id="submit-confirm-button"
            type="submit"
            disabled={downloadCardPending}
            onClick={handleDownloadClick}
            className={`flex justify-center items-center gap-2 mt-1 download-btn ${
              downloadCardPending ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <img src="images/campaign/download.svg" alt="download" />
            {downloadCardPending ? (
              <span className="to-grey-50">{usernameInput.loading}</span>
            ) : (
              usernameInput.downloadUsernameButton
            )}
          </button>
          <div className="flex flex-col text-center justify-center px-[15px] pb-2 items-center gap-[6px]">
            <Typography
              tag="h3"
              className="font-semibold leading-[30px] text-xl text-light-50 m-0"
            >
              {usernameInput.appLaunchMessage}
            </Typography>
            <Typography
              tag="span"
              className="text-grey-50 leading-[24px] font-normal text-base"
            >
              {confirmationMsg(formattedPhoneNumber)}
            </Typography>
          </div>
        </div>
      </div>
      <div className="absolute -top-[90px] -right-40  ">
        <WelcomeCard />
      </div>
    </>
  );
};
