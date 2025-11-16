import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {children}
        {/* ✅ Agregar el Toaster aquí */}
        <Toaster position="top-right" richColors closeButton duration={4000} expand={false} />
      </body>
    </html>
  );
}
