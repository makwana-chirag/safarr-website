import instagram from "public/images/socialMedia/instagram.svg";
import x from "public/images/socialMedia/x.svg";
import { v4 as uuidv4 } from "uuid";
import linkedin from "public/images/socialMedia/linkedin.svg";
import facebook from "public/images/socialMedia/facebook.svg";
import whatsapp from "public/images/socialMedia/whatsapp.svg";
import { routes } from "./route";

export const veryLargeHeight = 1290;
export const veryLargeWidth = 1290;

export const extraSmallWidth = 12;
export const minSmallWidth = 75;
export const extraSmallHeight = 15;

export const iconWidth = 25;
export const iconHeight = 25;

export const wip = "Work In Progress";
export const noResults = "No Results Found";

export const linkText = {
  checkItOut: "Check it Out",
  youtubeLink: "https://youtu.be/Pn-3kBFEypY",
};

export const footerSocialLinks = [
  {
    path: "https://www.instagram.com/safarr.app",
    title: "Instagram",
    imagePath: instagram,
    imgAlt: "instagram",
    className: "w-[25px] h-[25px]",
  },
  {
    path: "https://www.facebook.com/Safarrapp",
    title: "Facebook",
    imagePath: facebook,
    imgAlt: "facebook",
    className: "w-[25px] h-[25px]",
  },
  {
    path: "https://www.linkedin.com/company/elemenopee-technologies-pvt-ltd/",
    title: "LinkedIn",
    imagePath: linkedin,
    imgAlt: "linkedin",
    className: "w-[25px] h-[25px]",
  },
  {
    path: "https://x.com/SafarrApp",
    title: "X",
    imagePath: x,
    imgAlt: "x",
    className: "w-[25px] h-[25px]",
  },
  {
    path: "https://wa.me/message/5JTZ2LBPU7QDO1",
    title: "Whatsapp",
    imagePath: whatsapp,
    imgAlt: "whatsapp",
    className: "w-[25px] h-[25px]",
  },
];

export const headerMenu = [
  {
    id: 1,
    title: "Home",
    path: routes.home,
  },
  {
    id: 2,
    title: "About",
    path: routes.aboutUs,
  },
  {
    id: 3,
    title: "Support",
    path: routes.support,
  },
  {
    id: 4,
    title: "Contact Us",
    path: routes.contactUs,
  },
];

export const playStoreUrl =
  "https://play.google.com/store/apps/details?id=com.safarr&pcampaignid=web_share";

export const appStoreUrl = "https://apps.apple.com/in/app/safarr/id6736933805";

export const safarrStoreButton = [
  {
    id: uuidv4(),
    srcPath: "images/store/playStore.svg",
    alternateName: "icon-google-play",
    storeName: "Play Store",
    socialLink: playStoreUrl,
    adminSocialLink: playStoreUrl,
    btnText: "GET IN ON",
    imageClassName: "w-[22px]",
  },
  {
    id: uuidv4(),
    srcPath: "images/store/appStore.svg",
    alternateName: "icon-apple",
    storeName: "App Store",
    socialLink: appStoreUrl,
    adminSocialLink: appStoreUrl,
    btnText: "Download on the",
    imageClassName: "w-[22px]",
  },
];

export const safarrFooterLogo = {
  alternateName: "safarr-logo",
  logoClassName: "md:h-[44.68px] h-[35px] w-auto",
  logoPath: "images/footer/safarr-footer-white-logo.svg",
};

export const footerLinks = [
  {
    id: 1,
    title: "About",
    path: routes.aboutUs,
  },
  {
    id: 2,
    title: "Support",
    path: routes.support,
  },
  {
    id: 3,
    title: "Contact Us",
    path: routes.contactUs,
  },
  {
    id: 4,
    title: "Terms & Conditions",
    path: routes.termsCondition,
  },
  {
    id: 5,
    title: "Privacy Policy",
    path: routes.privacyPolicy,
  },
];

export const headerTitles = {
  keyFeatures: "Key Features",
  privacyPolicy: "Privacy Policy",
  termsAndConditions: "Terms & Conditions",
  contact: "Contact Us",
  helpCenter: "Help Center",
  support: "Support",
  about: "about Safarr!",
  ourStory: "Our Story",
};

export const cookieKeys = {
  accessToken: "accessToken",
  refreshToken: "refreshToken",
};

export const notFound = {
  lost: "Look like you're lost",
  notAvailable: "The page you are looking for is not available!",
  btnText: "Go to Home",
};
