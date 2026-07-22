import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono, Syne } from "next/font/google";
import AdminGate from "@/components/admin/AdminGate";
import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { Providers } from "@/components/shared/Providers";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { SITE_URL } from "@/lib/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.className} ${syne.variable} ${fraunces.variable} ${jetbrains.variable} min-h-screen antialiased bg-[#0A0C0A]`}
      >
        <Providers>
          <div className="relative flex min-h-screen flex-col overflow-x-hidden">
            {/* Warm charcoal-olive base — distinctly NOT a SaaS purple/indigo */}
            <div className="fixed inset-0 z-[-2] bg-[#0A0C0A]" />
            <div
              className="fixed inset-0 z-[-2] opacity-90"
              style={{
                background:
                  "radial-gradient(ellipse at 30% 10%, rgba(26, 77, 46, 0.16) 0%, transparent 55%), radial-gradient(ellipse at 80% 80%, rgba(212, 175, 55, 0.06) 0%, transparent 50%)",
              }}
            />

            {/* Ambient orbs in brand palette only (no purple) */}
            <div className="bg-blur-orb bg-blur-orb--army left-[-5%] top-[10%] h-[520px] w-[520px] opacity-50 animate-pulse" />
            <div className="bg-blur-orb bg-blur-orb--gold right-[-10%] top-[40%] h-[600px] w-[600px] opacity-35 animate-float-slow" />
            <div className="bg-blur-orb bg-blur-orb--army left-[15%] bottom-[5%] h-[460px] w-[460px] opacity-30 animate-float-slower" />

            <Navbar />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
          </div>
          <AdminGate />
        </Providers>
      </body>
    </html>
  );
}
