/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",  // <--- EL COMANDO MÁGICO. Genera HTML puro.
  images: {
    unoptimized: true, // Obligatorio porque SiteGround no optimiza imágenes al vuelo como Vercel.
  },
  trailingSlash: true, // Recomendado para que las rutas funcionen bien (/precio/ en vez de /precio.html)
};

export default nextConfig;