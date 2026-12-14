import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope/wght.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Client Operations Copilot | Abdul Iqbal",
  description:
    "A working synthetic-data portfolio prototype demonstrating evidence-grounded customer operations triage, human approval, and audit history through MCP.",
  metadataBase: new URL("https://client-operations-copilot.vercel.app"),
  openGraph: {
    title: "Client Operations Copilot",
    description: "A synthetic-data MCP portfolio prototype by Abdul Iqbal.",
    type: "website"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
