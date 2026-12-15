import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], weight: ["800"], variable: "--font-sora" });

export const metadata: Metadata = {
  metadataBase: new URL("https://garvil-os.vercel.app"),
  title: "Garvil Shah — AI/ML & Data Engineer",
  description:
    "Portfolio of Garvil Shah, AI/ML & Data Engineer. M.S. CS, Illinois Tech. Projects in model compression, federated learning, and agentic AI.",
  openGraph: {
    title: "Garvil Shah — AI/ML & Data Engineer",
    description:
      "Portfolio of Garvil Shah, AI/ML & Data Engineer. M.S. CS, Illinois Tech. Projects in model compression, federated learning, and agentic AI.",
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body className="font-sans antialiased bg-paper text-ink">{children}</body>
    </html>
  );
}
