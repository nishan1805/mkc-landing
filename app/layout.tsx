import type { Metadata } from "next";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/public-sans/latin-400.css";
import "@fontsource/public-sans/latin-500.css";
import "@fontsource/public-sans/latin-700.css";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import { GoogleTag } from "../components/tracking";
import "./globals.css";

export const metadata: Metadata = {
  title: "NDA Foundation After Class 8 | Major Kalshi Classes",
  description: "Explore the NDA Foundation programmes, residential campus and student results at Major Kalshi Classes in Prayagraj.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <GoogleTag />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
