import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Next.js Demo App",
  description: "Dự án làm quen với Next.js - SSR, SSG, API Routes, Zustand",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <nav className="nav">
          <a href="/" className="nav-brand">
            NextJS Demo
          </a>
          <a href="/ssr" className="nav-link">SSR</a>
          <a href="/ssg" className="nav-link">SSG</a>
          <a href="/zustand" className="nav-link">Zustand</a>
          <a href="/api/hello" className="nav-link">API</a>
        </nav>
        {children}
      </body>
    </html>
  );
}
