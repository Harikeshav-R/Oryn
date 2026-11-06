import "@/styles/globals.css";
import { Metadata } from "next";
import type { AppProps } from "next/app";
// import Layout from '../components/layout';

export const metadata: Metadata = {
  title: "oryn",
  description: "AI Screen and Voice Recording Software | oryn",
  icons: {
    icon: "/favicon.ico",
  },
  twitter: {
    card: "summary_large_image",
    title: "oryn",
    site: "@oryn",
    creator: "@oryn",
    description: "AI Screen and Voice Recording Software | oryn",
  },
};

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
