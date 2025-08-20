import { Typography } from "components/Typography";
import { useEffect, useState } from "react";
import { usernameInput } from "../constant";

interface TimerProps {
  handleButtonDisable: boolean;
  allowResend: boolean;
  handleButtonEnable: () => void;
  handleResendCode: () => void;
}

export const Timer = ({
  handleButtonDisable,
  allowResend,
  handleButtonEnable,
  handleResendCode,
}: TimerProps) => {
  const [delayResend, setDelayResend] = useState(59);

  const seconds = Math.floor(delayResend % 60);
  const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;
  useEffect(() => {
    const timer = setInterval(() => {
      setDelayResend((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    if (delayResend === 0) {
      handleButtonEnable();
      clearInterval(timer);
    }

    return () => {
      clearInterval(timer);
    };
  }, [delayResend]);

  return (
    <>
      {allowResend ? (
        <Typography
          tag="span"
          id="show-time"
          className="font-light leading-[30px] text-[12px] md:text-base text-grey-100 "
        >
          {`${usernameInput.resendTimer}:${formattedSeconds}`}
        </Typography>
      ) : (
        <div className="flex gap-2">
          <Typography
            tag="span"
            className="font-light leading-[30px] text-[12px] md:text-base text-grey-100 "
          >
            {usernameInput.condeReceived}
          </Typography>
          <button
            id="resend-button"
            disabled={handleButtonDisable}
            onClick={() => {
              setDelayResend(59);
              handleResendCode();
            }}
            type="button"
            className="flex justify-center items-center gap-2 resend-btn hover:border-light-50"
          >
            {usernameInput.resendOtp}
          </button>
        </div>
      )}
    </>
  );
};
