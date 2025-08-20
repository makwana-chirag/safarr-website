"use client";

import { HighlightedText } from "components/HighlightedWords";
import { Transition } from "components/Transition";
import { OverviewSection } from "modules/HeroSection/components/OverviewSection";
import { DIRECTION_VARIANTS } from "utils/animation";
import { heroSectionData } from "./constant";
import { Link } from "@remix-run/react";
import { routes } from "utils/route";

import "./heroSection.scss";
import { UsernameCarousel } from "./components/UserNameCarousel";
import html2canvas from "html2canvas";
import { useRef } from "react";
import { appStoreUrl, playStoreUrl } from "utils/constant";

export const HeroSection = () => {
  const words: string[] = heroSectionData.title.split(" ");
  const componentRef = useRef();

  const firstTwoWords = words.slice(0, 2).join(" ");
  const remainingWords = words.slice(2).join(" ");

  const downloadImage = () => {
    if (componentRef?.current) {
      html2canvas(componentRef.current).then((canvas) => {
        const link = document.createElement("a");
        link.href = canvas.toDataURL("image/jpg");
        link.download = "my-username.jpg";
        link.click();
      });
    }
  };

  return (
    <section
      id="overview"
      ref={componentRef}
      className="pt-16 pb-14 m-0 border-0 relative"
    >
      <div className="main-container flex flex-col gap-20">
        <div className="flex pt-10 mt mlg:flex-col mlg:items-center justify-between">
          <div className="left-section-container relative order-1 lg:order-2 ">
            <img
              src="images/heroSection/plane.svg"
              alt="Phone Screen"
              className="absolute hidden md:block transform right-14 top-0"
            />
            <Transition
              as="h2"
              className="mb-0 text-white text-5xl pt-12 md:text-7xl font-extrabold tracking-widest relative md:block"
              variants={DIRECTION_VARIANTS.FROM_BOTTOM}
              transition={{
                duration: 0.5,
              }}
            >
              <span className="block md:leading-[96px] leading-[50px] tracking-normal">
                {firstTwoWords}
              </span>
              <span className="block md:leading-[96px] leading-[50px] tracking-normal">
                {remainingWords}
              </span>
            </Transition>
            <HighlightedText
              normal
              text={heroSectionData.description}
              highlightWords={heroSectionData.highlightWords}
              highlightColors={heroSectionData.highlightedColors}
            />
            <div className="flex flex-col lg:flex-row gap-5 items-center lg:items-start ">
              <Link
                to={playStoreUrl}
                target="_blank"
                className="app-btn bg-dark-50 text-light-50 flex"
              >
                <img
                  src={"images/store/playStore.svg"}
                  alt="playStore"
                  className="w-10 h-6"
                />
                {heroSectionData.featureBtn}
              </Link>
              <Link
                to={appStoreUrl}
                target="_blank"
                className="app-btn bg-dark-50 text-light-50  flex"
              >
                <img
                  src={"images/store/appStore.svg"}
                  alt="appStore"
                  className="w-10 h-6"
                />
                {heroSectionData.downloadBtn}
              </Link>
            </div>
          </div>
          <div className="right-section-container lg:order-2">
            <OverviewSection />
          </div>
        </div>
        <UsernameCarousel />
      </div>
      <button className="hidden" onClick={downloadImage}>
        {heroSectionData.downloadImg}
      </button>
    </section>
  );
};
