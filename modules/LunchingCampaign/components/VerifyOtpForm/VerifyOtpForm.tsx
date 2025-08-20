import { useEffect, useState } from "react";
import { errorMessages, usernameInput } from "../constant";
import "./verifyOtpForm.scss";
import { Typography } from "components/Typography";
import { useEncryption } from "modules/LunchingCampaign/hooks/useEncryption";
import { useVerifyOtp } from "modules/LunchingCampaign/hooks/useVerifyOtp";
import classNames from "classnames";
import { useSendOtp } from "modules/LunchingCampaign/hooks/useSendOtp";
import { Timer } from "../Timer";
import { attachCounteryCode } from "utils/helper";
import OtpInput from "react-otp-input";

interface VerifyOtpFormProp {
  onVerifySubmit: () => void;
  handleChangeNumber: () => void;
  username: string;
  phoneNumber: string;
}
export const VerifyOtpForm = ({
  onVerifySubmit,
  phoneNumber,
  handleChangeNumber,
  username,
}: VerifyOtpFormProp) => {
  const [allowResend, setAllowResend] = useState(true);
  const [isError, setIsError] = useState(false);

  const [otp, setOtp] = useState("");

  const { encryptData } = useEncryption();

  const { verifyOtp, verifyOtpData, verifyOtpPending, verifyOtpSuccess } =
    useVerifyOtp();
  const handleButtonDisable = verifyOtpPending;

  useEffect(() => {
    if (verifyOtpData && verifyOtpSuccess) {
      onVerifySubmit();
    }
  }, [verifyOtpSuccess, verifyOtpData]);

  const { sendOtp } = useSendOtp();

  const handleButtonEnable = () => {
    setAllowResend(false);
  };

  const handleResendCode = () => {
    setAllowResend(true);
    setOtp("");
    sendOtp({ phoneNumber: `+91${phoneNumber}`, username, language: "EN" });
  };

  const handleSubmit = async () => {
    if (otp.split("").length !== 6) {
      return setIsError(true);
    }
    const phone = ["+91", phoneNumber].join("");
    const otpValue = Number(otp);
    const encryptedRequest = await encryptData({
      phone,
      username,
      otp: otpValue,
    });
    verifyOtp({ data: encryptedRequest });
  };

  const getMobileNumber = attachCounteryCode(phoneNumber);

  return (
    <form>
      <div className="flex flex-col justify-center items-center gap-[14px]">
        <div className="flex flex-col justify-center items-center ">
          <Typography
            tag="h3"
            className="font-semibold leading-[42px] text-[20px] md:text-[28px] text-lime-50 !my-0"
          >
            {usernameInput.verificationCode}
          </Typography>
          <div className="flex flex-col md:flex-row items-center gap-2">
            <Typography
              tag="h3"
              className="font-light leading-[30px] flex gap-2 text-lg md:text-xl text-grey-100 !my-0"
            >
              {`${usernameInput.codeSentConfirmation} `}
              <Typography
                tag="span"
                className="font-medium leading-[30px] text-lg md:text-xl text-grey-100 !my-0"
              >
                {getMobileNumber}
              </Typography>
            </Typography>
            <button
              id="change-button"
              onClick={handleChangeNumber}
              disabled={allowResend}
              type="submit"
              className={classNames(
                "flex justify-center items-center gap-2 resend-btn",
                allowResend
                  ? "hover:none cursor-not-allowed"
                  : "hover:border-light-50"
              )}
            >
              {usernameInput.changeNumber}
            </button>
          </div>
        </div>
        <div className="flex justify-center flex-col items-center gap-[12px]">
          <div className="flex justify-center gap-[6px]">
            <OtpInput
              value={otp}
              onChange={(otp) => {
                setIsError(false);
                setOtp(otp);
              }}
              numInputs={6}
              inputType="tel"
              containerStyle={{ gap: 6 }}
              renderInput={(props) => (
                <input
                  {...props}
                  autoComplete="off"
                  pattern={"[0-9]*"}
                  placeholder="0"
                  className={classNames(
                    "md:!w-[50px] md:!h-[52px] !h-9 !w-8 rounded-xl font-semibold text-center text-xl bg-transparent leading-[30px] border-[0.83px] text-light-50 border-grey-100 focus:border-light-50 focus:border-2 focus:outline-none placeholder:text-[#3c3c3c]",
                    {
                      "border-red-500": !props.value && isError,
                    }
                  )}
                />
              )}
            />
          </div>
          {isError ? (
            <span className="text-red-500 text-xs mt-0">
              {errorMessages.requiredOtp}
            </span>
          ) : null}
          <div>
            <Timer
              allowResend={allowResend}
              handleButtonDisable={handleButtonDisable}
              handleButtonEnable={handleButtonEnable}
              handleResendCode={handleResendCode}
            />
          </div>
        </div>
        <div className="flex flex-col justify-center items-center gap-3">
          <button
            id="submit-verify-button"
            disabled={handleButtonDisable}
            type="button"
            onClick={handleSubmit}
            className={`flex justify-center items-center gap-2 book-btn ${
              handleButtonDisable ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {handleButtonDisable ? (
              <span className="to-grey-50">{usernameInput.loading}</span>
            ) : (
              usernameInput.bookNowButton
            )}
          </button>
          <Typography
            tag="span"
            className="text-red-300 text-center leading-[15px] font-semibold text-[12px] "
          >
            {usernameInput.campaignInfo}
          </Typography>
        </div>
      </div>
    </form>
  );
};
