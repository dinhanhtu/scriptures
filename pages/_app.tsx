import type { AppProps } from "next/app";
import Layout from "../components/layout/layout";
import "../styles/globals.css";
import ConvexClientProvider from "./ConvexClientProvider";

type ExtendedPage = AppProps["Component"] & { fullBleed?: boolean };

function MyApp({ Component, pageProps }: AppProps) {
  const fullBleed = (Component as ExtendedPage).fullBleed === true;
  return (
    <ConvexClientProvider>
      {fullBleed ? (
        <Component {...pageProps} />
      ) : (
        <Layout>
          <Component {...pageProps} />
        </Layout>
      )}
    </ConvexClientProvider>
  );
}
export default MyApp;
