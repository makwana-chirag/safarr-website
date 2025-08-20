import { json, type MetaFunction, LoaderFunction } from "@remix-run/node";
import { ToastNotification } from "components/Toaster/Toaster";
import { AppConfig } from "config/app.config";
import { HeroSection, KeyFeatures } from "modules";

export const loader: LoaderFunction = async ({ request }) => {
  const config: AppConfig = {
    appBaseUrl: process.env.APP_BASE_URL ?? "",
    apiBaseUrl: process.env.API_BASE_URL ?? "",
    publicKey: process.env.PUBLIC_KEY ?? "",
    isProduction: process.env.PRODUCTION ?? "",
    sentryDsn: process.env.APP_SENTRY_DSN_URL ?? "",
    gtmId: process.env.APP_GTM_ID ?? "",
    gTag: process.env.APP_G_TAG ?? "",
  };

  const res = await fetch(`${config.apiBaseUrl}/user/pre-booked-usernames`);
  const data = await res.json();

  return json({
    data,
    ...config,
  });
};

export const meta: MetaFunction = ({
  data,
}: {
  data: { appBaseUrl?: string; isProduction?: string };
}) => {
  const { appBaseUrl, isProduction } = data;

  const production = isProduction === "production" || false;

  return [
    { title: "Safarr" },
    {
      name: "description",
      content:
        "Safarr is a community-driven platform to discover, connect and engage with like-minded Safarrites in a superfun and safe way promising meaningful connections and an authentic experience.",
    },
    {
      name: "keywords",
      content: [
        "Find a date online",
        "Best dating site for singles",
        "Local dating site",
        "Matchmaking for singles",
        "Find love online",
        "Meet new people",
        "Safe online dating",
        "Meet people in your city",
        "Real relationships online",
        "Online dating profiles that work",
        "Game dating site",
      ].join(", "),
    },
    {
      name: "robots",
      content: production ? "index, follow" : "noindex, nofollow",
    },
    { property: "og:locale", content: "en_IN" },
    {
      property: "og:title",
      content: "Safarr: Social <Find-Your-Kind> Platform",
    },
    {
      property: "og:description",
      content:
        "Safarr is a community-driven platform to discover, connect and engage with like-minded Safarrites in a superfun and safe way promising meaningful connections and an authentic experience.",
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "Safarr" },
    {
      property: "og:url",
      content: `${appBaseUrl}/images/heroSection/banner.png`,
    },
    {
      property: "og:image",
      content: `${appBaseUrl}/images/heroSection/banner.png`,
    },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "675" },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "Safarr: Social <Find-Your-Kind> Platform",
    },
    {
      name: "twitter:description",
      content:
        "Safarr is a community-driven platform to discover, connect and engage with like-minded Safarrites in a superfun and safe way promising meaningful connections and an authentic experience.",
    },
    {
      name: "twitter:image",
      content: `${appBaseUrl}/images/heroSection/banner.png`,
    },
    { name: "twitter:image:width", content: "1200" },
    { name: "twitter:image:height", content: "675" },
    { rel: "icon", href: "/favicon.png" },
  ];
};

export const Index = () => (
  <main role="main" className="main font-outfit">
    {/* <Campaign /> */}
    <HeroSection />
    <KeyFeatures />
    <ToastNotification />
  </main>
);

export default Index;
