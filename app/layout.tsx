import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Your TYPETECH Components
import { AuthProvider } from "./context/AuthContext"; // <-- NEW: Added AuthProvider
import { CartProvider } from "./context/CartContext";
import { Header } from "./components/Header";
import Footer from "./components/Footer";
import { CartDrawer } from "./components/CartDrawer";
import { CartToast } from "./components/CartToast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TYPETECH — Tech Accessories & Wholesale",
  description: "TYPETECH online store — chargers, audio, peripherals, and phone accessories in Rwanda.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900">
        
        {/* NEW: AuthProvider now wraps the entire application! */}
        <AuthProvider>
          <CartProvider>
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
            <CartDrawer />
            <CartToast />
          </CartProvider>
        </AuthProvider>
        
      </body>
    </html>
  );
}