import type { Metadata } from "next";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/lib/session";
import { AgentProvider } from "@/lib/agent";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700", "900"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UpperCervicalCare.com × Cricket — A first look",
  description:
    "A first look at UpperCervicalCare.com's dedicated Cricket instance: an AI chief executive officer for the Upper Cervical profession.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${lato.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-navy">
        <SessionProvider>
          <AgentProvider>{children}</AgentProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
