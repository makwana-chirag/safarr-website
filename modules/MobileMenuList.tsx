import { headerMenu, linkText } from "utils/constant";
import { ClientLink } from "./ClientLink";

import "./style/mobileMenuList.scss";
import { Link } from "@remix-run/react";

interface Props {
  isMobileMenuVisible: boolean;
  onClick: () => void;
}

export const MobileMenuList = ({ isMobileMenuVisible, onClick }: Props) => (
  <div
    className={`header-tab-popup transition-all duration-500 ${
      !isMobileMenuVisible ? "hidden" : ""
    }`}
    id="mobile-header"
  >
    <div className="btn-wrapper">
      <ul className="tab-list" id="mobile-nav">
        {headerMenu.map(({ id, path, title }) => (
          <li key={id}>
            <ClientLink href={path} onClick={onClick}>
              {title}
            </ClientLink>
          </li>
        ))}
      </ul>
    </div>
    <div className="download-btn-container">
      <Link
        to={linkText.youtubeLink}
        target="_blank"
        className="app-button !cursor-pointer flex lg:gap-2 lg:hidden opacity-60"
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
);
