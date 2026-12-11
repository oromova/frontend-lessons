import { Poppins, JetBrains_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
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
    <html lang="uz" className={`${poppins.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
