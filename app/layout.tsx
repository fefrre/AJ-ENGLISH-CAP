import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

// Configuración de fuentes del Brand System
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
});

const manrope = Manrope({ 
  subsets: ["latin"], 
  variable: "--font-manrope", 
  display: 'swap',
});

export const metadata: Metadata = {
  title: "AJ Career Accelerator | TOEFL 10H",
  description: "Desbloquea trabajos mejor pagados con inglés certificado.",
  // ESTO ASEGURA QUE TU PÁGINA DE VENTAS SÍ APAREZCA EN GOOGLE
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased bg-aj-bg text-aj-text`}>
        {children}
      </body>
    </html>
  );
}