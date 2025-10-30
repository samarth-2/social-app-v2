import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { Providers } from "@/redux/Providers";
import "./globals.css";
import ProtectedRoute from "@/components/ProtectedRoute";

export const metadata: Metadata = {
  title: "Social App",
  description: "made for socializing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50">
        <Providers>
          <ProtectedRoute>
            <Navbar />
            <main className="flex-1 p-6">{children}</main>
            <footer className="bg-gray-200 text-center p-4">Social App</footer>
          </ProtectedRoute>
        </Providers>
      </body>
    </html>
  );
}
