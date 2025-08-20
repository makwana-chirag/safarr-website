import { HeaderTitle } from "modules/HeaderTitle";
import { headerTitles, linkText } from "utils/constant";
import { aboutUs } from "./constant";
import { Typography } from "components/Typography";
import { routes } from "utils/route";
import { Link } from "@remix-run/react";
import { FaddedLine } from "modules/FaddedLine";
import "./about.scss";

export const About = () => (
  <section className="flex flex-col pt-20 pb-14 m-0 border-0 relativer md:max-w-[1060px] mx-7">
    <div className="flex flex-col md:pb-12 pb-0 pt-5 gap-8 md:gap-12 justify-center items-center">
      <div className="w-full">
        <HeaderTitle
          title={headerTitles.ourStory}
          subText={headerTitles.about}
        />
        <div className="w-full">
          <FaddedLine />
        </div>
      </div>
      <div>
        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
          <figure className="md:!w-[400px] md:!h-[240px] border-[1.5px] border-light-50 rounded-3xl justify-center items-center flex ">
            <img
              src="images/aboutUs/aboutUsCamping.png"
              alt="campfire"
              className="w-full h-full md:w-[215.89px] md:h-[180px] p-4"
            />
          </figure>
          <div className="max-w-[620px] text-start">
            <Typography
              tag="span"
              className="font-light text-base md:text-xl leading-[30px]  lg:h-[222px] lg:w-[620px] text-light-50 !my-0 text-start"
            >
              One evening, it all clicked: 7 friends, endless cups of chai, and
              a deep conversation. We realized something, social and dating
              platforms today are either focused on endless scrolling,
              meme-sharing, or swiping on strangers based on superficial data.
            </Typography>
            <Typography
              tag="span"
              className="font-medium text-xl md:text-2xl leading-[30px] lg:h-[222px] lg:w-[620px] text-light-50 !my-0 text-start "
            >
              The true social experience
            </Typography>
            <Typography
              tag="span"
              className="font-light text-base md:text-xl leading-[30px] lg:h-[222px] lg:w-[620px] text-light-50 !my-0 text-start "
            >
              of knowing what's happening in your friends' lives and meeting
              people you genuinely vibe with, all in a safe and nontoxic space,
              feels like a relic of the past.
            </Typography>
          </div>
        </div>
        <Typography
          tag="p"
          className="font-light text-base md:text-xl  text-light-50 leading-[30px] text-start"
        >
          {aboutUs.problemWithDatingApps}
        </Typography>
        <Typography
          tag="p"
          className="font-light text-base md:text-xl  !mb-0 text-light-50 leading-[30px] text-start"
        >
          {aboutUs.foundingStory}
        </Typography>
      </div>
      <figure className="border-[1.5px] border-light-50 rounded-3xl md:py-[70.91px] md:px-[60px] py-[40px] px-[30px] ">
        <img
          src="images/header/safarr-logo-white.svg"
          alt="safarr-logo"
          className="md:w-[280px] md:h-[78.18px] w-[200px] h-[50px]"
        />
      </figure>
      <div className="flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center gap-5">
          <img
            src={aboutUs.missionImage}
            alt="light-bulb"
            className="h-[80px] w-[80px]"
          />
          <Typography
            tag="p"
            className="font-normal text-lg md:text-2xl leading-[25px] md:leading-[36px] text-light-50 md:pr-20 !my-0 md:text-start text-center"
          >
            {aboutUs.missionImageDescription}
          </Typography>
        </div>
        <FaddedLine />
        <ol className="list-decimal list-inside mt-2 pl-0 ml-0 gap-6 md:gap-[39px] flex flex-col">
          {aboutUs.platformIssues.map(({ description, img, title }) => (
            <div
              key={title}
              className="flex flex-col md:gap-[39px] gap-6 md:flex-row items-center md:items-center"
            >
              <img src={img} alt={title} className="w-[140px] h-[140px]" />
              <div className="flex flex-col justify-center items-start">
                <li className="font-medium text-xl md:text-[28px] text-center text-light-50 leading-[42px]">
                  {title}
                </li>
                <Typography
                  tag="p"
                  className="font-light text-base md:text-xl  text-grey-50 leading-[30px] !m-0 text-start"
                >
                  {description}
                </Typography>
              </div>
            </div>
          ))}
        </ol>
      </div>
      <Typography
        tag="p"
        className="font-light text-base md:text-xl  text-light-50 leading-[30px] text-start"
      >
        {aboutUs.visionText}
      </Typography>
      <div className="flex flex-col md:p-10 p-5 justify-center gap-2 items-center card-gradient">
        <Typography
          tag="h4"
          className="font-medium md:text-4xl text-xl leading-[30px] md:leading-[54px] text-light-50 !m-0 md:text-start text-center"
        >
          {aboutUs.closingStatement}
        </Typography>
        <Typography
          tag="span"
          className="font-light text-base md:text-2xl leading-[25px] md:leading-[36px] text-grey-50 md:text-start text-center"
        >
          {aboutUs.followUpText}
        </Typography>
      </div>
      <div className="flex items-center justify-center">
        <Link
          to={linkText.youtubeLink}
          className="greenlight-btn"
          target="_blank"
        >
          {aboutUs.callToActionText}
        </Link>
      </div>
    </div>
  </section>
);
