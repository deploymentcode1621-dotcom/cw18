import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope, Noto_Sans_Devanagari, Noto_Sans_Kannada } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Preloader } from "@/components/layout/Preloader";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { isLocale, locales, t } from "@/i18n/config";
import { clinicSchema } from "@/lib/schema";
import "../globals.css";

const head = Fraunces({ subsets: ["latin"], variable: "--font-head", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap" });
const kannada = Noto_Sans_Kannada({ subsets: ["kannada"], variable: "--font-kn", display: "swap" });

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    metadataBase: new URL(site.url),
    title: { default: t(site.name, locale), template: `%s | ${t(site.name, locale)}` },
    applicationName: t(site.name, locale),
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: "#46307a" };

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={`${head.variable} ${body.variable} ${deva.variable} ${kannada.variable}`} data-scroll-behavior="smooth">
      <body>
        <Preloader locale={locale} />
        <a href="#main" className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">{t(ui.skip, locale)}</a>
        <JsonLd data={clinicSchema(locale)} />
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <FloatingActions locale={locale} />
      </body>
    </html>
  );
}
