import { MetaFunction } from "@remix-run/node";
import { HelpCenter } from "modules";

export const meta: MetaFunction = ({
  data,
}: {
  data: { appBaseUrl?: string };
}) => {
  const { appBaseUrl } = data ?? { appBaseUrl: "" };

  return [
    { name: "title", content: "Support" },
    {
      name: "description",
      content:
        "Click to find the FAQs on getting started, privacy, subscriptions and more.",
    },
    { property: "og:title", content: "Support" },
    {
      property: "og:description",
      content:
        "Click to find the FAQs on getting started, privacy, subscriptions and more.",
    },
    {
      property: "og:url",
      content: `${appBaseUrl}/images/heroSection/banner.png`,
    },
    {
      property: "og:image",
      content: `${appBaseUrl}/images/heroSection/banner.png`,
    },
  ];
};

export const Index = () => (
  <main role="main" className="main">
    <HelpCenter />
  </main>
);

export default Index;
