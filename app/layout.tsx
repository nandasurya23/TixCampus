import "./globals.css";
import { Toaster } from "sonner";
import { ReactNode } from "react";

export const metadata = {
  title: "Ticketing Event Platform",
  description: "Platform penjualan tiket online untuk berbagai event dan seminar kampus.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Basic Meta */}
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />

        {/* Open Graph / Social Preview */}
        <meta property="og:title" content={metadata.title} />
        <meta property="og:description" content={metadata.description} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/og-image.png" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={metadata.title} />
        <meta name="twitter:description" content={metadata.description} />
        <meta name="twitter:image" content="/og-image.png" />
      </head>

      <body className="bg-white text-black">
        {children}

        {/* Global Toast */}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
