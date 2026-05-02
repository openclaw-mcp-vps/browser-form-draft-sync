import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormDraftSync – Sync form drafts across devices",
  description: "Never lose form progress again. Automatically saves and syncs incomplete forms across all your devices via encrypted cloud storage."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c3bba39a-cb9a-47e9-8029-9d8abd0f5be6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
