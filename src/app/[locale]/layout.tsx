import {Header} from "@/components/header";
import {CartProvider} from "@/contexts/cart-context";
import {routing} from '@/i18n/routing';
import {QueryProvider} from "@/providers/query-provider";
import type {Metadata} from "next";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {Baloo_2, Geist, Geist_Mono} from "next/font/google";
import {notFound} from 'next/navigation';
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baloo2 = Baloo_2({
  variable: "--font-baloo-2",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

export const metadata: Metadata = {
  title: "Coffee Delivery",
  description: "Encontre o café perfeito para qualquer hora do dia",
  icons: {
    icon: '/favicon.ico',
  },
};

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string;}>;
}) {
  const {locale} = await params;

  // Ensure that the incoming `locale` is valid
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={`${geistSans.variable} ${geistMono.variable} ${baloo2.variable} antialiased font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <QueryProvider>
            <CartProvider>
              <Header />
              {children}
            </CartProvider>
          </QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
