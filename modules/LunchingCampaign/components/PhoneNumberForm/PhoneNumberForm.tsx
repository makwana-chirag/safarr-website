"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import { errorMessages, formType, usernameInput } from "../constant";
import "./phoneNumberForm.scss";
import { Typography } from "components/Typography";
import { useSendOtp } from "modules/LunchingCampaign/hooks/useSendOtp";
import classNames from "classnames";

interface PhoneNumberProp {
  handleSetStep: (val: string) => void;
  handleSetPhoneNumber: (value: string) => void;
  username: string;
}

export const PhoneNumberForm = ({
  handleSetStep,
  username,
  handleSetPhoneNumber,
}: PhoneNumberProp) => {
  const [phoneNumber, setPhoneNumber] = useState<string>();
  const { sendOtp, sendOtpData, sendOtpPending, sendOtpSuccess } = useSendOtp();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (sendOtpData && sendOtpSuccess && phoneNumber) {
      handleSetStep(formType.verifyOtp);
      handleSetPhoneNumber(phoneNumber);
    }
  }, [phoneNumber, sendOtpSuccess, sendOtpData]);

  const countryData = [
    {
      code: "+91",
      flagUrl: "images/campaign/indianFlag.svg",
      alt: "indian flag",
    },
  ];

  const handleButtonDisable = sendOtpPending;

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" && phoneNumber && phoneNumber.length === 10) {
        event.preventDefault();
      }
    };
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [phoneNumber]);

  const isValidIndianPhoneNumber = (phoneNumber: string) => {
    const phoneRegex = /^[6789]\d{9}$/;
    return phoneRegex.test(phoneNumber);
  };

  const handlePhoneNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value.replace(/\D/g, "");

    if (inputValue.length <= 10) {
      setPhoneNumber(inputValue);
      setIsError(false);
    }
  };

  const handleChangeUsername = () => {
    handleSetStep(formType.username);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!phoneNumber || phoneNumber.trim() === "") {
      setIsError(true);
      setErrorMessage(errorMessages.onlyNumber);
      inputRef.current?.focus();
    } else if (phoneNumber.length !== 10) {
      setIsError(true);
      setErrorMessage(errorMessages.phoneNumberLength);
      inputRef.current?.focus();
    } else if (!isValidIndianPhoneNumber(phoneNumber)) {
      setIsError(true);
      setErrorMessage(errorMessages.invalidPhoneNumber);
      inputRef.current?.focus();
    } else {
      setIsError(false);
      setErrorMessage(null);
      sendOtp({ phoneNumber: `+91${phoneNumber}`, username, language: "EN" });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col justify-center items-center gap-6">
        <div className="flex flex-col justify-center items-center ">
          <Typography
            tag="h3"
            className="font-semibold leading-[42px] text-[20px] md:text-[28px] text-lime-50 !my-0"
          >
            {usernameInput.phoneNumberPrompt}
          </Typography>
          <div className="flex gap-2 md:flex-row flex-col items-center">
            <Typography
              tag="h3"
              className="font-light leading-[30px] text-base text-center md:text-xl text-grey-100 !my-0"
            >
              {usernameInput.verificationInfo}
            </Typography>
            <button
              id="change-username-button"
              onClick={handleChangeUsername}
              className="flex justify-center w-fit items-center gap-2 resend-btn hover:border-light-50"
            >
              {usernameInput.changeUsername}
            </button>
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-2">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-5">
              {countryData.map(({ flagUrl, alt, code }) => (
                <>
                  <img src={flagUrl} alt={alt} className="w-6 h-4" />
                  <select
                    className="ml-1 font-semibold text-base leading-[24px] text-light-50 bg-transparent focus:outline-none"
                    defaultValue="91"
                    style={{
                      WebkitAppearance: "none",
                      MozAppearance: "none",
                      appearance: "none",
                      pointerEvents: "none",
                    }}
                  >
                    <option key={code} value={code}>
                      {code}
                    </option>
                  </select>
                </>
              ))}
              <div className="h-6 w-px bg-grey-300 mx-3" />
            </div>
            <input
              ref={inputRef}
              className={classNames(
                "w-[230px] h-[56px] pl-24 px-5 py-4 rounded-[71.43px] font-semibold  border-[0.83px] text-base leading-[24px] bg-transparent text-light-50 focus:outline-none",
                isError ? "border-red-500" : "border-grey-100",
                "border-2 focus:border-light-50 box-border"
              )}
              value={phoneNumber}
              type="text"
              id="phoneNumber"
              name="phoneNumber"
              onChange={handlePhoneNumberChange}
              maxLength={10}
              style={{
                WebkitAppearance: "none",
                MozAppearance: "textfield",
              }}
              placeholder="_ _ _ _ _ _ _ _ _ "
            />
          </div>
          {isError && errorMessage && (
            <span className="text-red-500 text-xs mt-0">{errorMessage}</span>
          )}
        </div>
        <div className="flex flex-col justify-center items-center gap-3">
          <button
            id="submit-phone-button"
            disabled={handleButtonDisable}
            type="submit"
            className={`flex justify-center items-center gap-2 book-btn ${
              handleButtonDisable ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {handleButtonDisable ? (
              <span className="to-grey-50">{usernameInput.loading}</span>
            ) : (
              usernameInput.sendCodeButton
            )}
          </button>
          <Typography
            tag="span"
            className="text-red-300 leading-[15px] font-semibold text-[12px]"
          >
            {usernameInput.campaignInfo}
          </Typography>
        </div>
      </div>
    </form>
  );
};
