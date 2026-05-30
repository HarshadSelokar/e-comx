import type { Metadata } from "next";

import { GlobalLayout } from "@/components/layouts/global-layout";
import { AppProviders } from "@/providers/app-providers";

import "./globals.css";

export const metadata: Metadata = {
  title: "E-Com X",
  description: "Production-ready e-commerce foundation built with Next.js and NestJS.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppProviders>
          <GlobalLayout>{children}</GlobalLayout>
        </AppProviders>
      </body>
    </html>
  );
}
