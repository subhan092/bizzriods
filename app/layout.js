import { Geist, Geist_Mono ,Lato  } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";






const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata = {
  title: "Bizzriods ",
  description: "The Steriods - for your buisness",
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <link rel="bizzriods-icon" href="/favicon"></link>
      <body
        className={`${geistSans.variable} ${geistMono.variable}  antialiased`}
      >
        <Navbar/>
        <main> {children} </main>
      </body>
    </html>
  );
}
