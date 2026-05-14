import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MedRefill Tracker — Never Miss a Refill Again",
  description: "Track medication refills, monitor insurance coverage changes, and find the cheapest pharmacy options. Built for patients with chronic conditions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f24fd694-06cb-4853-9c41-351625e0266e"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
