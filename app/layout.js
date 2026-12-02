import { Bebas_Neue, Inter } from "next/font/google";
import { DATA } from "../data/portfolio";
import "./globals.css";

const display = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: `${DATA.name} | A Portfolio Film`,
  description: `${DATA.name}: ${DATA.scenes.map((s) => s.role).join(", ")}.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
