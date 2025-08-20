import { LoaderFunction } from "@remix-run/node";
import { routes } from "utils/route";

enum ChangeFrequency {
  weekly = "weekly",
  monthly = "monthly",
}

export const loader: LoaderFunction = () => {
  const appBaseUrl = process.env.APP_BASE_URL;

  const staticSitemap = [
    {
      url: appBaseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: ChangeFrequency.weekly,
    },
    {
      url: `${appBaseUrl}${routes.aboutUs}`,
      lastModified: new Date().toISOString(),
      changeFrequency: ChangeFrequency.weekly,
    },
    {
      url: `${appBaseUrl}${routes.contactUs}`,
      lastModified: new Date().toISOString(),
      changeFrequency: ChangeFrequency.weekly,
    },
    {
      url: `${appBaseUrl}${routes.privacyPolicy}`,
      lastModified: new Date().toISOString(),
      changeFrequency: ChangeFrequency.weekly,
    },
    {
      url: `${appBaseUrl}${routes.termsCondition}`,
      lastModified: new Date().toISOString(),
      changeFrequency: ChangeFrequency.weekly,
    },
    {
      url: `${appBaseUrl}${routes.support}`,
      lastModified: new Date().toISOString(),
      changeFrequency: ChangeFrequency.weekly,
    },
  ];

  const content = `<?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${staticSitemap
        .map(
          (page) => `
          <url>
            <loc>${page.url}</loc>
            <lastmod>${page.lastModified}</lastmod>
            <changefreq>${page.changeFrequency}</changefreq>
          </url>
        `
        )
        .join("")}
    </urlset>
  `;

  return new Response(content.trim(), {
    status: 200,
    headers: {
      "Content-Type": "application/xml",
    },
  });
};
