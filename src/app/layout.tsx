import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif } from "next/font/google";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Baca Karakter dari Tanggal Lahir | ARKANA",
  description:
    "Masukkan tanggal lahir, temukan arketipe karakter Anda dalam sembilan pola. Gratis, instan, tanpa quiz.",
  openGraph: {
    title: "ARKANA · Nine Archetypes",
    description:
      "Masukkan tanggal lahir, temukan arketipe karakter Anda dalam sembilan pola.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${instrumentSerif.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
