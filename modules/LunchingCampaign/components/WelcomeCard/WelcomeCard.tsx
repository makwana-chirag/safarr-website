import { Typography } from "components/Typography";
import { usernameInput } from "../constant";
import "./welcomeCard.scss";

export const WelcomeCard = () => (
  <div
    id="successCard"
    className="pt-16 pb-14 m-0 border-0 flex justify-center "
  >
    <div className="hidden lg:flex justify-center gap-3 rotate-6 items-center opacity-1 flex-col w-full max-w-[260.51px] h-[298px] success-card p-[20px]">
      <div className="flex justify-center items-center flex-col text-center">
        <Typography
          tag="h3"
          className="text-light-50 font-semibold text-base leading-[24px] m-0 mt-2"
        >
          {usernameInput.cardTitle}
          <Typography
            tag="p"
            className="text-light-50 font-light text-base leading-[24px] m-0"
          >
            {usernameInput.successCardMessage}
          </Typography>
        </Typography>
      </div>
      <img
        alt="heart icon"
        className="w-[30px]"
        src="images/campaign/heart.svg"
      />
      <div className="flex text-center justify-center flex-col items-center gap-1">
        <Typography
          tag="span"
          className="text-light-50 font-semibold text-base leading-[24px] m-0 flex flex-col"
        >
          {usernameInput.successCardText}
          <Typography
            tag="span"
            className="text-light-50  font-semibold text-base leading-[24px] m-0"
          >
            {usernameInput.successCardText2}
          </Typography>
        </Typography>
      </div>
    </div>
  </div>
);
