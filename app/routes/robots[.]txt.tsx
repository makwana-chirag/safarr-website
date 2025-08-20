import { LoaderFunction } from "@remix-run/node";

export const loader: LoaderFunction = () => {
  const appBaseUrl = process.env.APP_BASE_URL;
  const isProduction = process.env.PRODUCTION;

  const rules = isProduction
    ? "User-agent: *\nAllow: /\n"
    : "User-agent: *\nDisallow: /\n";

  const sitemap = `Sitemap: ${appBaseUrl}/sitemap.xml`;

  const robotsTxt = `${rules}${sitemap}`;

  return new Response(robotsTxt, {
    headers: {
      "Content-Type": "text/plain",
    },
  });
};
