/** @type {import('next').NextConfig} */
const nextConfig = {
  // Optimización para producción
  compress: true,
  
  // Configuración para archivos estáticos
  assetPrefix: process.env.NODE_ENV === 'production' ? '' : '',
  
  // Configuración de imágenes
  images: {
    unoptimized: true, // Necesario para hosting compartido
    domains: ['api.laborwasserdemexico.com', 'laborwasserdemexico.com']
  },

  // Configuración para cPanel/Apache - forzar navegación tradicional
  trailingSlash: false,
  
  // Headers de seguridad
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
};

export default nextConfig;