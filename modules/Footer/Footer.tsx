import { Link } from "@remix-run/react";
import {
  extraSmallHeight,
  extraSmallWidth,
  footerLinks,
  footerSocialLinks,
  iconHeight,
  iconWidth,
  safarrFooterLogo,
  safarrStoreButton,
} from "utils/constant";
import "./footer.scss";
import { Typography } from "components/Typography";
import { footerText } from "./constant";
import { FaddedLine } from "modules/FaddedLine";

export const Footer = () => (
  <footer className="footer-main-section md:px-[80px] px-5 mx-auto max-w-[1440px]">
    <FaddedLine />
    <div className="footer-section">
      <div className="flex flex-col gap-[29.32px] items-center md:items-start lg:items-start">
        <img
          src={safarrFooterLogo.logoPath}
          alt={safarrFooterLogo.alternateName}
          className={safarrFooterLogo.logoClassName}
        />
        <div>
          <Typography
            tag="p"
            className="text-light-50 font-light text-base !m-0 hidden md:block"
          >
            {footerText.copyrightText}
          </Typography>
          <Typography
            tag="p"
            className="text-light-50 font-light text-base !m-0 hidden md:block"
          >
            {footerText.poweredBy}
          </Typography>
        </div>
      </div>
      <div className="flex flex-col gap-3 leading-[24px]">
        {footerLinks.slice(0, 3).map(({ path, title }) => (
          <Typography
            tag="span"
            key={path}
            className="text-light-50 font-normal text-base hover:text-primary"
          >
            <Link to={path}>{title}</Link>
          </Typography>
        ))}
      </div>
      <div className="flex flex-col gap-3 leading-[24px]">
        {footerLinks.slice(3).map(({ path, title }) => (
          <Typography
            tag="span"
            key={path}
            className="text-light-50 font-normal text-base hover:text-primary"
          >
            <Link to={path}>{title}</Link>
          </Typography>
        ))}
      </div>
      <div className="flex lg:items-start items-center flex-col gap-2 text-base h-[78px] w-[208px]">
        <Typography
          tag="span"
          className="flex gap-4 text-xl font-semibold ml-2 text-light-50"
        >
          {footerText.social}
        </Typography>
        <div className="flex gap-2">
          {footerSocialLinks.map(
            ({ title, imagePath, imgAlt, path, className }) => {
              const hoverClass =
                {
                  Facebook: "hover:bg-facebook",
                  X: "hover:bg-twitter",
                  LinkedIn: "hover:bg-linkedin",
                  Instagram:
                    "hover:bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]",
                  YouTube: "hover:bg-youtube",
                  Whatsapp: "hover:bg-whatsapp",
                }[title] ?? "hover:bg-gray-500";
              return (
                <Link
                  key={title}
                  to={path}
                  className={`w-[40px] h-[40px] rounded-full flex items-center justify-center ${hoverClass} p-2 transition-colors duration-300`}
                  target="_blank"
                  title={title}
                >
                  <img
                    src={imagePath}
                    alt={imgAlt}
                    width={iconWidth}
                    height={iconHeight}
                    className={className}
                  />
                </Link>
              );
            }
          )}
        </div>
      </div>
      <div className="flex flex-col gap-5 !p-2 justify-center">
        {safarrStoreButton.map(
          ({
            id,
            alternateName,
            srcPath,
            storeName,
            socialLink,
            imageClassName,
            btnText,
          }) => (
            <Link
              className="play-store-btn cursor-pointer"
              to={socialLink}
              target="_blank"
              key={id}
            >
              <img
                height={extraSmallWidth}
                width={extraSmallHeight}
                src={srcPath}
                alt={alternateName}
                className={imageClassName}
              />
              <Typography
                tag="span"
                className="font-semibold text-base flex justify-center items-start flex-col h-[31px] w-[80px]"
              >
                <Typography
                  tag="span"
                  className="font-medium flex items-center justify-center text-[9.75px] h-[12px] tracking-tight text-white leading-[9.75px]"
                >
                  {btnText}
                </Typography>
                <Typography
                  tag="span"
                  className="text-[1rem] flex items-center justify-center text-white h-[16px] whitespace-nowrap"
                >
                  {storeName}
                </Typography>
              </Typography>
            </Link>
          )
        )}
      </div>
      <div>
        <Typography
          tag="p"
          className="text-light-50 font-light text-base !m-0 block md:hidden"
        >
          {footerText.copyrightText}
        </Typography>
        <Typography
          tag="p"
          className="text-light-50 font-light text-base !m-0 block md:hidden"
        >
          {footerText.poweredBy}
        </Typography>
      </div>
    </div>
  </footer>
);
