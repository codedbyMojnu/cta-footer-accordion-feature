// app/layout.js
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata = {
  title: "Plumbing Pros - Professional Plumbing Services",
  description: "Your trusted partner for all plumbing, drainage, and bathroom needs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.className}>
      <body>{children}</body>
    </html>
  );
}
