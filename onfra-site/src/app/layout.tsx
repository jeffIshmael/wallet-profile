import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const archivo = localFont({ src: "./fonts/archivo.woff2", variable: "--font-text", weight: "100 900", display: "swap", declarations: [{ prop: "font-stretch", value: "62% 125%" }] });
const plex = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-code",
  display: "swap",
});

const title = "OnFRA: financial intelligence for AI agents";
const description = "One MCP server that turns any Celo wallet into exact figures your agent can use: payments, cash flow, habits, balances and warning signs.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: "%s | OnFRA" },
  description,
  openGraph: { title, description, siteName: "OnFRA", type: "website", images: [{ url: "/og.png", width: 1200, height: 630, alt: "One line leaves OnFRA's endpoint and reaches each of its tools" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  other: { "mcp-manifest": "/.well-known/mcp.json" },
};
export const viewport: Viewport = { themeColor: "#1a1226" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
