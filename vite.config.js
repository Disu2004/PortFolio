import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const ipLocationProxy = {
  '/api/ip-location': {
    target: 'http://ip-api.com',
    changeOrigin: true,
    rewrite: () =>
      '/json/?fields=status,message,continent,country,countryCode,regionName,city,zip,lat,lon,timezone,isp,org,as,query',
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: ipLocationProxy,
  },
  preview: {
    proxy: ipLocationProxy,
  },
})
