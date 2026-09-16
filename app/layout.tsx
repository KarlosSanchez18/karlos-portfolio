import type { Metadata } from "next";
import "@fontsource/dm-sans/latin-400.css";
import "@fontsource/dm-sans/latin-500.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karlos Sanchez — Software & automation",
  description: "Web and desktop systems, automations and integrations for real business operations. Selected work by Karlos Sanchez: lead tracking, AI voice and browser automation.",
  openGraph: {
    title: "Karlos Sanchez — Software systems & automation",
    description: "Software for work that shouldn't stay manual. Real projects in lead tracking, AI voice and browser automation.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
