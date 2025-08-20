import { MetaFunction } from "@remix-run/node";
import { About } from "modules";

export const meta: MetaFunction = ({
  data,
}: {
  data: { appBaseUrl?: string };
}) => {
  const { appBaseUrl } = data ?? { appBaseUrl: "" };
  return [
    { name: "title", content: "About Safarr" },
    { name: "description", content: "Click to find the story behind Safarr." },
    { property: "og:title", content: "About Us" },
    {
      property: "og:description",
      content: "Click to find the story behind Safarr.",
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
    <About />
  </main>
);

export default Index;
