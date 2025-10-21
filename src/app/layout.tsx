import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VetGestión 360",
  description: "Panel veterinario municipal - Gestión de usuarios y atenciones",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-100`}>
        {/* 🔔 Toaster global para notificaciones */}
        <Toaster position="top-right" toastOptions={{ duration: 3000 }} />

        {/* 🌐 Contenido dinámico */}
        {children}
      </body>
    </html>
  );
}
