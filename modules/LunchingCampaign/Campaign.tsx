import { useEffect, useState } from "react";
import { CampaignCard } from "./components/CampaignCard";
import { PhoneNumberForm } from "./components/PhoneNumberForm";
import { UsernameForm } from "./components/UsernameForm";
import { VerifyOtpForm } from "./components/VerifyOtpForm";
import { formType, usernameInput } from "./components/constant";
import { ConfirmationCard } from "./components/ConfirmationCard";
import { Typography } from "components/Typography";
import classNames from "classnames";
import { UsernameCarousel } from "modules/HeroSection/components/UserNameCarousel";

import "./campaign.scss";

export const Campaign = () => {
  const [step, setStep] = useState(formType.username);
  const [isSuccessCard, setIsSuccessCard] = useState(false);
  const [username, setUsername] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handleSetUsername = (value: string) => {
    setUsername(value);
  };

  const handleSetPhoneNumber = (value: string) => {
    setPhoneNumber(value);
  };

  const handleSetStep = (val: string) => {
    setStep(val);
  };

  useEffect(() => {
    const handleResetCampaignState = () => {
      setStep(formType.username);
      setIsSuccessCard(false);
    };

    const listener = handleResetCampaignState as EventListener;

    window.addEventListener("resetCampaignState", listener);

    return () => {
      window.removeEventListener("resetCampaignState", listener);
    };
  }, []);

  const renderForm = () => {
    const usernameComponent = (
      <UsernameForm
        onVerifySubmit={() => setStep(formType.phoneNumber)}
        handleSetUsername={handleSetUsername}
      />
    );

    switch (step) {
      case formType.username:
        return usernameComponent;
      case formType.phoneNumber:
        return (
          <PhoneNumberForm
            handleSetStep={handleSetStep}
            handleSetPhoneNumber={handleSetPhoneNumber}
            username={username}
          />
        );
      case formType.verifyOtp:
        return (
          <VerifyOtpForm
            onVerifySubmit={() => {
              setStep(formType.successCard);
              setIsSuccessCard(true);
            }}
            handleChangeNumber={() => setStep(formType.phoneNumber)}
            username={username}
            phoneNumber={phoneNumber}
          />
        );
      case formType.successCard:
        return (
          <ConfirmationCard username={username} phoneNumber={phoneNumber} />
        );
      default:
        return usernameComponent;
    }
  };

  const showGif = step === formType.successCard;

  const returnTitle =
    step === formType.successCard
      ? usernameInput.congratulations
      : usernameInput.titleReadyForJourney;

  return (
    <section
      id="overview"
      className="md:pt-24 pt-16 pb-7 md:m-0 !mx-16 border-0 relative"
    >
      <div className="flex justify-center items-center lg:gap-7 gap-3 mt-[7px]">
        <img
          className={classNames("md:w-[64px] md:h-[64px] h-[40px] w-[40px]", {
            hidden: !showGif,
          })}
          alt="confetti"
          src="images/campaign/leftConfetti.gif"
        />
        <Typography
          tag="h2"
          className={classNames(
            "text-grey-50 leading-[72px] md:text-5xl text-3xl font-semibold !m-0 flex text-center flex-col justify-center items-center",
            { "py-8": isSuccessCard, "p-8": !isSuccessCard }
          )}
        >
          {returnTitle}
          {!isSuccessCard && (
            <Typography
              tag="span"
              className="bg-text-gradient bg-clip-text mt-5 text-transparent"
            >
              {usernameInput.socialPlatform}
            </Typography>
          )}
        </Typography>
        <img
          className={classNames("md:w-[64px] md:h-[64px] h-[40px] w-[40px]", {
            hidden: !showGif,
          })}
          alt="confetti"
          src="images/campaign/rightConfetti.gif"
        />
      </div>
      <div className="flex flex-col">
        <img
          className={classNames(
            "top-60 self-center w-full h-auto chat-bubble-mobile",
            {
              "max-w-[600px]": !isSuccessCard,
              "max-w-[500px]": isSuccessCard,
            }
          )}
          alt="bubble-tags"
          src="images/campaign/chatBubbles/topSideIcons.svg"
        />
        <img
          className={classNames(
            "absolute xl:right-[-8px] lg:right-[-40px] xl:w-[250px] xl:top-36 lg:top-[225px] opacity-50 chat-bubble",
            {
              "-right-16 lg:w-[170px]": isSuccessCard,
              "-right-2 lg:w-[180px]": !isSuccessCard,
            }
          )}
          alt="bubble-tags"
          src="images/campaign/chatBubbles/rightSideIcons.svg"
        />
        <img
          className={classNames(
            "absolute xl:left-[-8px] lg:left-[-40px] xl:w-[250px] xl:top-36 lg:top-[225px] opacity-50 chat-bubble",
            {
              "-left-5 lg:w-[170px]": isSuccessCard,
              "-left-5 lg:w-[180px]": !isSuccessCard,
            }
          )}
          alt="bubble-tags"
          src="images/campaign/chatBubbles/leftSideIcons.svg"
        />
        <CampaignCard isSuccessCard={isSuccessCard}>
          {renderForm()}
        </CampaignCard>
        <img
          className={classNames(
            "self-center chat-bubble-mobile w-full h-auto",
            {
              "max-w-[600px]": !isSuccessCard,
              "max-w-[500px]": isSuccessCard,
            }
          )}
          alt="bubble-tags"
          src="images/campaign/chatBubbles/bottomSideIcons.svg"
        />
        <UsernameCarousel />
      </div>
    </section>
  );
};
