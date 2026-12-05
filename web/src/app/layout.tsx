import type { Metadata } from "next";
import { Hind_Siliguri, Inter } from "next/font/google";
import { LangProvider } from "@/lib/i18n";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali", "latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "শিকড় · Shikor — Land document checks",
  description:
    "Shikor reads a property's land documents, rebuilds the ownership and inheritance chain, and reports in Bangla wherever the documents contradict each other.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="bn" className={`${inter.variable} ${hind.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <LangProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LangProvider>
      </body>
    </html>
  );
}
