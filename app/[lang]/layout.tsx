import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Header from "../components/home/header/Header";
import Footer from "../components/footer/Footer";
import { getDictionary } from "../i18n/dictionaries";
import { locales, defaultLocale } from "../i18n/config";
import type { Locale } from "../i18n/config";
import { notFound } from "next/navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const isUk = lang === "uk";
  return {
    metadataBase: new URL("https://velar.studio"),
    title: {
      default: isUk
        ? "Velar Studio — Сайти, що конвертують"
        : "Velar Studio — High-performance websites that convert",
      template: "%s | Velar Studio",
    },
    description: isUk
      ? "Ми проєктуємо та розробляємо преміальні сайти, SaaS-платформи та e-commerce системи з фокусом на конверсію та зростання."
      : "We design and develop premium websites, SaaS platforms and e-commerce systems focused on conversion, performance and revenue growth.",
    themeColor: "#0B0B0C",
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!locales.includes(lang as Locale)) {
    notFound();
  }

  const locale = lang as Locale;
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#0B0B0C] text-white font-sans"
      >
        <Header dict={dict} locale={locale} />

        <main className="flex-1 flex flex-col">
          <div className="h-[80px]" /> {/* spacer */}
          {children}
        </main>

        <Footer dict={dict} locale={locale} />
      </body>
    </html>
  );
}
