import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Voice Career Agent",
  description: "ElevenLabs Agent + GPT-4o voice demo"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
