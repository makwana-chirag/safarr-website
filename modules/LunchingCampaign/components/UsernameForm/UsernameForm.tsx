"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { errorMessages, usernameInput } from "../constant";
import "./usernameForm.scss";
import { Typography } from "components/Typography";
import { useGetUsername } from "modules/LunchingCampaign/hooks/useGetUsername";
import classNames from "classnames";
import { Toaster, ToasterType } from "components/Toaster/Toaster";

interface UsernameFormProp {
  onVerifySubmit: () => void;
  handleSetUsername: (value: string) => void;
}

export const UsernameForm = ({
  onVerifySubmit,
  handleSetUsername,
}: UsernameFormProp) => {
  const length = 11;
  const initialUserNameValues = [
    "S",
    "A",
    "F",
    "A",
    "R",
    "R",
    "",
    "",
    "",
    "",
    "",
  ];
  const inputRef = useRef<HTMLInputElement[]>(Array(length).fill(null));
  const [usernameValues, setUsernameValues] = useState<string[]>(
    initialUserNameValues
  );
  const [errorIndexes, setErrorIndexes] = useState<number[]>([]);
  const [isError, setIsError] = useState(false);

  const {
    getUsername,
    usernameData,
    usernameLoading,
    usernameSuccess,
    usernameRefetching,
  } = useGetUsername(usernameValues.join(""));

  useEffect(() => {
    if (!usernameData?.alreadyBooked && usernameSuccess) {
      onVerifySubmit();
      handleSetUsername(usernameValues.join(""));
    } else if (usernameData?.alreadyBooked && !usernameRefetching) {
      Toaster(ToasterType.error, errorMessages.usernameTaken);
    }
  }, [usernameData?.alreadyBooked, usernameRefetching]);

  const handleTextChange = (input: string, index: number) => {
    setUsernameValues((prevValues) => {
      const newValues = [...prevValues];
      newValues[index] = input.toUpperCase();
      return newValues;
    });

    setErrorIndexes((prevIndexes) => {
      const updatedIndexes = input
        ? prevIndexes.filter((errorIndex) => errorIndex !== index)
        : [...new Set([...prevIndexes, index])];
      return updatedIndexes;
    });

    if (input.length === 1 && index < length - 1) {
      inputRef.current[index + 1]?.focus();
    }
  };

  const handleInputChanges = (
    e: FormEvent<HTMLInputElement>,
    inputIndex: number
  ) => {
    const value = e.currentTarget.value;

    if (/^\d$/.test(value) || value === "") {
      handleTextChange(value, inputIndex);
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    inputIndex: number
  ) => {
    if (e.key === "Delete") {
      if (usernameValues[inputIndex]) {
        setUsernameValues((prevValues) => {
          const newValues = [...prevValues];
          newValues[inputIndex] = ""; // Clear the previous input
          return newValues;
        });
        return;
      }
    }
    if (e.key === "Backspace" && inputIndex >= 6) {
      if (usernameValues[inputIndex]) {
        setUsernameValues((prevValues) => {
          const newValues = [...prevValues];
          newValues[inputIndex] = ""; // Clear the previous input
          return newValues;
        });
        return;
      }
      if (!usernameValues[inputIndex]) {
        inputRef.current[inputIndex - 1]?.focus();
        return;
      }
    }
  };

  const handleInputFocus = (inputIndex: number) => {
    const inputElement = inputRef.current[inputIndex];

    if (inputElement) {
      inputElement.setSelectionRange(0, inputElement.value.length);

      inputElement.classList.add("focused-input");
      inputElement.addEventListener("blur", () => {
        inputElement.classList.remove("focused-input");
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsError(true);

    const emptyIndexes = usernameValues
      .slice(6)
      .map((value, index) => (value === "" ? index + 6 : -1))
      .filter((index) => index !== -1);

    if (emptyIndexes.length > 0) {
      setErrorIndexes(emptyIndexes);
      inputRef.current[emptyIndexes[0]]?.focus();
    } else {
      getUsername();
    }
  };

  useEffect(() => {
    const emptyIndexes = usernameValues
      .slice(6)
      .map((value, index) => (value === "" ? index + 6 : -1))
      .filter((index) => index !== -1);
    setErrorIndexes(emptyIndexes);
    if (emptyIndexes.length > 0) {
      inputRef.current[emptyIndexes[0]]?.focus();
    }
  }, [usernameValues]);

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col justify-center items-center gap-6">
        <div className="flex flex-col justify-center items-center max-w-[510px]">
          <Typography
            tag="h3"
            className="font-semibold leading-[42px] text-center text-[20px] md:text-[28px] text-grey-50 !my-0"
          >
            {usernameInput.reserveUsername}
          </Typography>
          <Typography
            tag="h5"
            className="font-light md:leading-[23.4px] leading-[20px] text-center text-[15px] md:text-[18px] text-grey-100 !my-0"
          >
            {usernameInput.descriptionLineOne}
          </Typography>
          <Typography
            tag="h5"
            className="font-light leading-[23.4px] text-center text-[14px] md:text-[18px] text-grey-100 !my-0"
          >
            {usernameInput.descriptionLineTwo}
          </Typography>
        </div>
        <div className="flex justify-center flex-col items-center gap-[6px]">
          <div className="flex justify-center max-w-[250px] md:max-w-[350px] flex-wrap md:flex-nowrap md:mt-0 gap-[6px]">
            {Array.from({ length }, (_, inputIndex) => (
              <div key={inputIndex} className="flex flex-col items-center">
                <input
                  className={classNames(
                    "md:w-[50px] md:h-[52px] h-9 w-8 rounded-xl font-semibold text-center text-xl bg-transparent leading-[30px] border-[0.83px] text-light-50 border-grey-100 focus:border-light-50 focus:border-2 focus:outline-none",
                    errorIndexes.includes(inputIndex) && isError
                      ? "border-red-500"
                      : "border-white",
                    !usernameValues[inputIndex]
                      ? "placeholder:text-[#3c3c3c] bg-transparent"
                      : ""
                  )}
                  value={usernameValues[inputIndex] || ""}
                  type="tel"
                  id="username"
                  name="username"
                  maxLength={1}
                  ref={(ref) =>
                    (inputRef.current[inputIndex] = ref as HTMLInputElement)
                  }
                  placeholder="0"
                  pattern={"[0-9]*"}
                  onFocus={() => handleInputFocus(inputIndex)}
                  onChange={(e) => handleInputChanges(e, inputIndex)}
                  onInput={(e) => handleInputChanges(e, inputIndex)}
                  autoComplete="off"
                  onKeyDown={
                    inputIndex >= 6
                      ? (e) => handleKeyDown(e, inputIndex)
                      : undefined
                  }
                  disabled={inputIndex < 6}
                  title=""
                />
              </div>
            ))}
          </div>
          {errorIndexes.length && isError ? (
            <span className="text-red-500 text-xs mt-0">
              {errorMessages.requiredUsername}
            </span>
          ) : null}
        </div>
        <div className="flex flex-col justify-center items-center gap-3">
          <button
            id="submit-username-button"
            disabled={usernameLoading}
            type="submit"
            className={`flex justify-center items-center gap-2 book-btn ${
              usernameLoading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {usernameLoading ? (
              <span className="to-grey-50">{usernameInput.loading}</span>
            ) : (
              usernameInput.bookUsernameButton
            )}
          </button>
          <Typography
            tag="span"
            className="text-red-300 leading-[15px] font-semibold text-[12px] text-center"
          >
            {usernameInput.campaignInfo}
          </Typography>
        </div>
      </div>
    </form>
  );
};
