import { MetaFunction } from "@remix-run/node";
import { TermAndCondition } from "modules";

export const meta: MetaFunction = ({
  data,
}: {
  data: { appBaseUrl?: string };
}) => {
  const { appBaseUrl } = data ?? { appBaseUrl: "" };
  return [
    { name: "title", content: "Terms and Conditions" },
    {
      name: "description",
      content: "Click to View Terms and Conditions for Safarr.",
    },
    { property: "og:title", content: "Terms and Conditions" },
    {
      property: "og:description",
      content: "Click to View Terms and Conditions for Safarr.",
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
    <TermAndCondition />
  </main>
);

export default Index;
