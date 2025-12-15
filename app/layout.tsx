import type { Metadata } from "next";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

import "./globals.css";


export const metadata: Metadata = {
  title: "Car Hub",
  description:"Car Hub is a Formula 1 showcase platform highlighting F1 cars, their performance, design, and evolution, with future coverage of drivers, races, and seasons"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="relative"
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
