import { Typography } from "components/Typography";
import "./style/headerTitle.scss";
interface HeaderTitleProps {
  title: string;
  subText?: string;
}
export const HeaderTitle = ({ title, subText }: HeaderTitleProps) => (
  <header className="header-section-main">
    <Typography
      tag="h1"
      className="text-light-50 font-medium md:text-5xl text-2xl"
    >
      {title}
    </Typography>
    {subText && (
      <Typography
        tag="h1"
        className="flex gap-2 !mb-5 ml-2 justify-end items-baseline"
      >
        <span className="text-light-50 leading-[42px] font-light md:text-[28px] text-[18px] ">
          {subText.split(" ")[0]}
        </span>
        <span className="text-light-50 leading-[42px] font-medium md:text-5xl text-xl">
          {subText.split(" ")[1]}
        </span>
      </Typography>
    )}
  </header>
);
