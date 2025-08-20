import { MetaFunction } from "@remix-run/node";
import { Privacy } from "modules";

export const meta: MetaFunction = ({
  data,
}: {
  data: { appBaseUrl?: string };
}) => {
  const { appBaseUrl } = data ?? { appBaseUrl: "" };

  return [
    { name: "title", content: "Privacy" },
    { name: "description", content: "Click to find Privacy Policy of Safarr." },
    { property: "og:title", content: "Privacy" },
    {
      property: "og:description",
      content: "Click to find Privacy Policy of Safarr.",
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
    <Privacy />
  </main>
);

export default Index;
