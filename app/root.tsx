import {
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLoaderData,
  json,
} from "@remix-run/react";
import type { LinksFunction, LoaderFunction } from "@remix-run/node";

import "./tailwind.css";
import "./globals.css";
import { HomeLayout } from "layout/HomeLayout";
import { Footer, NavigationBar } from "modules";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { notFound } from "utils/constant";
import { routes } from "utils/route";
import { browserTracingIntegration, init } from "@sentry/remix";
import { AppConfig } from "config/app.config";
import packageJson from "../package.json";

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
  return json({
    ...config,
  });
};

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=Comfortaa:wght@400;500;600&display=swap",
  },
];

export function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [queryClient] = useState(() => new QueryClient());

  const {
    isProduction = false,
    sentryDsn = "",
    gtmId = "",
    gTag = "",
  } = useLoaderData<typeof loader>() || {};

  if (isProduction) {
    init({
      dsn: sentryDsn,
      tracesSampleRate: 1.0,
      release: `${packageJson.name}@${packageJson.version}`,
      replaysSessionSampleRate: 0.1,
      replaysOnErrorSampleRate: 1.0,
      integrations: [browserTracingIntegration({})],
      ignoreErrors: [/^.*is not defined/g],
    });
  }

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${gtmId}`}
        ></script>
        {isProduction && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${gTag}');
          `,
            }}
          ></script>
        )}
        <Meta />
        <Links />
      </head>
      <body className="relative max-w-[100%]">
        <QueryClientProvider client={queryClient}>
          <NavigationBar />
          <HomeLayout>{children}</HomeLayout>
          <Footer />
          <ScrollRestoration />
          <Scripts />
        </QueryClientProvider>
      </body>
    </html>
  );
}

export function ErrorBoundary() {
  return (
    <div className="flex flex-col pt-20 pb-14 m-0 border-0  w-full h-[calc(100vh-206px)]">
      <div className="main-container flex flex-col pt-12 h-full w-full">
        <div className="flex-grow">
          <section className="page_404 py-10 font-serif">
            <div className="container mx-auto">
              <div className="flex justify-center">
                <div className="w-full sm:w-10/12 text-center">
                  <div className="four_zero_four_bg bg-center bg-cover h-60">
                    <h1 className="text-white text-9xl">404</h1>
                  </div>
                  <div className="contant_box_404 mt-[-50px]">
                    <h3 className="text-4xl text-white">{notFound.lost}</h3>
                    <p className="text-lg text-gray-200 mt-5">
                      {notFound.notAvailable}
                    </p>
                    <Link
                      to={routes.home}
                      className="inline-block rounded-3xl py-2 px-5 mt-4 text-xl font-semibold bg-primary text-dark-50 hover:bg-green-500"
                    >
                      {notFound.btnText}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return <Outlet />;
}
