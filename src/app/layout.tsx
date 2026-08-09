import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hassan.dev"),
  title: "Hasanur Rahman — Full Stack Developer",
  description:
    "Hasanur Rahman — Full Stack Developer specializing in Angular, React, Node.js, Express, MongoDB and AI integrations. Building fast, reliable web applications end to end.",
  keywords: [
    "Full Stack Developer",
    "Angular Developer",
    "React Developer",
    "Node.js",
    "Express",
    "MongoDB",
    "TypeScript",
    "Web Development",
    "AI",
    "OpenAI",
    "Chatbot",
  ],
  authors: [{ name: "Hasanur Rahman" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Hasanur Rahman — Full Stack Developer",
    description:
      "Full Stack Developer building fast, reliable web applications with Angular, React, Node.js and AI.",
    images: ["/og-image.svg"],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0b1120",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hasanur Rahman",
  jobTitle: "Full Stack Developer",
  knowsAbout: [
    "Angular",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "TypeScript",
    "OpenAI",
    "AI Integrations",
  ],
  url: "https://hassan.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <ChatBot />
        </ThemeProvider>
      </body>
    </html>
  );
}
