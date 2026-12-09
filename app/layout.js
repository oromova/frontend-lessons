import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata = {
  title: {
    default: "Frontend UZ | Frontend darslari o'zbek tilida",
    template: "%s | Frontend UZ",
  },
  description:
    "HTML, CSS, JavaScript, React, Next.js va TypeScript bo'yicha o'zbek tilidagi bepul darslar va intervyu savollari.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="uz"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
