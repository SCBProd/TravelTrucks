import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Header from "../components/Header/head";
import { ReactNode } from "react";
import Providers from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-family",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--second-family",
});

export const metadata = {
  title: {
    default: "TravelTrucks | Camper rental",
    template: "%s | TravelTrucks",
  },
  description: "Browse, filter, and book a camper for your next journey.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="uk" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
