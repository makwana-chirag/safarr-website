import { HeaderTitle } from "modules/HeaderTitle";
import { footerSocialLinks, headerTitles } from "utils/constant";
import { contact } from "./constant";
import { Typography } from "components/Typography";
import { Link } from "@remix-run/react";
import { routes } from "utils/route";
import "./contact.scss";
import { FaddedLine } from "modules/FaddedLine";

export const Contact = () => (
  <section className="flex flex-col pt-20 pb-14 mx-7 border-0 relative w-full lg:max-w-[1060px]">
    <div className="flex flex-col pb-12 pt-5 gap-12 justify-center items-center">
      <div className="w-full ">
        <div className="mb-12 overflow-hidden ">
          <HeaderTitle title={headerTitles.contact} />
          <FaddedLine />
        </div>
        <div className="flex flex-col md:gap-12 gap-6 px-5">
          <div className="flex flex-col gap-4 items-center lg:items-start">
            <Typography
              tag="span"
              className="md:text-xl text-base font-normal leading-[30px] text-light-50 text-start"
            >
              {contact.introText}
            </Typography>
            <Link
              to={routes.support}
              className="contact-btn group border border-light-50 bg-dark-50 text-light-50 py-4 pl-10 pr-8 flex justify-center items-center relative"
            >
              <Typography tag="span">{headerTitles.helpCenter}</Typography>
              <div className="relative flex items-center">
                <img
                  className="block group-hover:hidden md:h-full h-[20px] w-auto"
                  src="images/contact/rightArrow.svg"
                  alt="Right Arrow"
                />
                <img
                  className="hidden group-hover:block md:h-auto h-[20px] w-auto"
                  src="images/contact/rightArrowBlack.svg"
                  alt="Right Arrow Black"
                />
              </div>
            </Link>
          </div>
          <Typography
            tag="span"
            className="md:text-xl text-base  font-normal leading-[30px] text-light-50 text-start"
          >
            {contact.additionalInfo}
          </Typography>
          <div className="flex flex-col md:gap-10 gap-5">
            {contact.contactMethods.map(
              ({ description, email, title, emailTo }) => (
                <div
                  key={title}
                  className="flex flex-col justify-start items-start"
                >
                  <Typography
                    tag="h2"
                    className="md:text-[26px] text-xl md:font-semibold !m-0 md:leading-[42px] leading-[32px] text-center text-light-50 "
                  >
                    {title}
                  </Typography>
                  <Typography
                    tag="span"
                    className="md:text-xl text-base font-normal md:leading-[30px]  text-light-50 text-start"
                  >
                    {description}
                  </Typography>
                  <Link to={emailTo} className="text-blue-300 ">
                    {email}
                  </Link>
                </div>
              )
            )}
          </div>
          <div className="flex lg:gap-10 gap-5 flex-col items-start  lg:items-center md:flex-row">
            <div className="flex flex-col gap-2 md:gap-6 text-start">
              <Typography
                tag="h3"
                className="font-semibold text-xl md:text-[26px] leading-[35px] text-light-50 !m-0"
              >
                {contact.sectionTitle}
              </Typography>
              <div className="flex gap-2 flex-col lg:flex-row items-start">
                <div className=" w-auto md:w-[300px] h-auto ">
                  <div className="flex gap-6">
                    {footerSocialLinks.map((social) => {
                      const hoverClass =
                        {
                          Facebook: "hover:bg-facebook",
                          X: "hover:bg-twitter",
                          LinkedIn: "hover:bg-linkedin",
                          Instagram:
                            "hover:bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]",
                          YouTube: "hover:bg-youtube",
                          Whatsapp: "hover:bg-whatsapp",
                        }[social.title] ?? "group-hover:bg-gray-500";

                      return (
                        <div
                          key={social.path}
                          className="flex flex-col items-center"
                        >
                          <Link
                            className="social-links group"
                            target="_blank"
                            to={social.path}
                          >
                            <div
                              className={`w-[40px] h-[40px] rounded-full flex items-center justify-center ${hoverClass} p-2 transition-colors duration-300`}
                            >
                              <img
                                src={social.imagePath}
                                alt={`${social.title}-icon`}
                                className="w-6 h-6"
                              />
                            </div>
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
            <div className="max-w-[400px] w-full h-auto flex items-start justify-start">
              <Typography
                tag="h3"
                className="!m-0 font-semibold text-xl md:text-xl text-start sm:text-2xl flex flex-col leading-[30px] text-light-50"
              >
                {contact.hoursTitle}
                <Typography
                  tag="span"
                  className="font-light text-[16px] sm:text-[20px] mt-2 leading-[28px] sm:leading-[32px] text-white"
                >
                  {contact.officeHoursLineOne}
                </Typography>
                <Typography
                  tag="span"
                  className="font-light text-[16px] sm:text-[20px] leading-[28px] sm:leading-[32px]"
                >
                  {contact.officeHoursLineTwo}
                </Typography>
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);
