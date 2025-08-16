import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import ClientOnly from "./components/ClientOnly";
import RegisterModal from "./components/RegisterModal";
import ToasterProvider from "./providers/toasterProvider";
import LoginModal from "./components/LoginModal";
import getCurrentUser from "./actions/getCurrentUser";
import RentModal from "./components/RentModal";
import SearchModal from "./components/SearchModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nunito = Nunito({
  // variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Airbnb app",
  description: "Airbnb clone",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentUser = await getCurrentUser();

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased ${nunito.className}`}
      >
        <ClientOnly>
          <ToasterProvider />

          <RegisterModal />

          <LoginModal />

          <RentModal />

          <SearchModal />

          <Navbar currentUser={currentUser} />
        </ClientOnly>

        <div className="px-10 pt-35 pb-20">{children}</div>
      </body>
    </html>
  );
}
