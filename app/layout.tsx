import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

/* Kanit is the only typeface. It is not variable, so each weight in use is
   loaded explicitly. */
const sans = Kanit({
  variable: "--font-sans-face",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIA Collective — Purpose in Action",
  description:
    "NIA Collective houses NIA Voice and NIA Impact: speaking, facilitation and advocacy-led institutional practice.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={sans.variable}
    >
      <head>
        {/* Material Symbols is still used by the existing /docs page only.
            Remove once those icons are replaced with Lucide (doc §5). */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
