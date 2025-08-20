"use client";

import { useState } from "react";
import { Link } from "@remix-run/react";
import ClickAwayListener from "react-click-away-listener";
import { routes } from "utils/route";
import { headerMenu, iconHeight, iconWidth, linkText } from "utils/constant";
import siteLogo from "public/images/header/safarr-logo-white.svg";
import mobileMenuBar from "public/images/header/menu-bar.svg";
import { ClientLink } from "../ClientLink";
import { MobileMenuList } from "../MobileMenuList";
import "./navigationBar.scss";
import { Typography } from "components/Typography";
import { FaddedLine } from "modules/FaddedLine";

export const NavigationBar = () => {
  const [isMobileMenu, setIsMobileMenu] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenu(!isMobileMenu);
  };

  const handleLogoClick = () => {
    window.dispatchEvent(new Event("resetCampaignState"));
  };

  return (
    <nav className="header-main-section backdrop-blur-lg fixed">
      <div className="header-section main-container">
        <div className="flex gap-3  items-center justify-center">
          <Link onClick={handleLogoClick} to={routes.home}>
            <img
              src={siteLogo}
              className="md:h-[44.68px] h-[35px] w-auto"
              alt="safarr logo"
            />
          </Link>
          <Typography tag="p" className="coming-soon">
            We' re LIVE
          </Typography>
        </div>
        <div className="lg:flex flex-row w-[345px] h-[24px] gap-[40px] text-base leading-[24px] font-light hidden items-center text-light-50  ">
          {headerMenu.map(({ id, path, title }) => (
            <ClientLink href={path} key={id}>
              {title}
            </ClientLink>
          ))}
        </div>
        <ClickAwayListener onClickAway={() => setIsMobileMenu(false)}>
          <div className="flex-center bg-primary text-white h-10 border rounded-md w-12 lg:hidden items-center">
            <button
              onClick={toggleMobileMenu}
              className="h-full w-full flex-center"
            >
              <img
                src={mobileMenuBar}
                alt="mobileMenuBar"
                width={iconWidth}
                height={iconHeight}
              />
            </button>
            <MobileMenuList
              isMobileMenuVisible={isMobileMenu}
              onClick={toggleMobileMenu}
            />
          </div>
        </ClickAwayListener>
        <div className="download-btn-contain">
          <Link
            to={linkText.youtubeLink}
            target="_blank"
            className="app-button !cursor-pointer lg:flex lg:gap-2 hidden opacity-60"
          >
            <img
              src={"images/header/youtube.svg"}
              alt="appStore"
              className="w-7 h-7"
            />
            {linkText.checkItOut}
          </Link>
        </div>
      </div>
      <FaddedLine />
    </nav>
  );
};
