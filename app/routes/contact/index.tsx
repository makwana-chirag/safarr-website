import { MetaFunction } from "@remix-run/node";
import { Contact } from "modules";

export const meta: MetaFunction = ({
  data,
}: {
  data: { appBaseUrl?: string };
}) => {
  const { appBaseUrl } = data ?? { appBaseUrl: "" };
  return [
    { title: "Contact us" },
    {
      name: "description",
      content:
        "Click to contact us via mail or give us a call. Happy to help!.",
    },
    { property: "og:title", content: "Contact us" },
    {
      property: "og:description",
      content: "Click to contact us via mail or give us a call. Happy to help!",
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
    <Contact />
  </main>
);

export default Index;
