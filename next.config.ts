import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // --- CONFIGURACIÓN DE EXPORTACIÓN ESTÁTICA ---
  output: 'export', // Genera HTML estático (Vital para SiteGround/Hostinger/cPanel)
  trailingSlash: true, // Genera carpetas /ruta/index.html (Mejor para SEO en hosting estático)
  
  // --- IMÁGENES ---
  images: {
    unoptimized: true, // OBLIGATORIO en 'export'. Next.js no tocará las imágenes, las servirá tal cual.
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com', // Definimos esto por seguridad y orden
      },
    ],
  },

  // --- OPTIMIZACIÓN DE CÓDIGO ---
  reactStrictMode: true, // Ayuda a detectar errores en desarrollo
  
  // Esto elimina todos los console.log de tu código cuando subes a producción
  // ¡Hace que tu web sea ligeramente más rápida y limpia!
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
};

export default nextConfig;