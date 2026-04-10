import type { AppProps } from "next/app";
import Layout from "../components/layout/layout";
import "../styles/globals.css";
import ConvexClientProvider from "./ConvexClientProvider";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ConvexClientProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </ConvexClientProvider>
  );
}

export default MyApp;
