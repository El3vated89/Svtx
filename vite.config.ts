import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: './',
    root: 'servtrax-product-site',
    plugins: [react(), tailwindcss()],
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'servtrax-product-site'),
      },
    },
    build: {
      outDir: path.resolve(__dirname, 'dist'),
      emptyOutDir: true,
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'servtrax-product-site/index.html'),
          cleaning: path.resolve(__dirname, 'servtrax-product-site/industry-cleaning.html'),
          contractors: path.resolve(__dirname, 'servtrax-product-site/industry-contractors.html'),
          equipment: path.resolve(__dirname, 'servtrax-product-site/industry-equipment-rentals.html'),
          handyman: path.resolve(__dirname, 'servtrax-product-site/industry-handyman.html'),
          hvac: path.resolve(__dirname, 'servtrax-product-site/industry-hvac.html'),
          landscaping: path.resolve(__dirname, 'servtrax-product-site/industry-landscaping.html'),
          pest: path.resolve(__dirname, 'servtrax-product-site/industry-pest.html'),
          plumbing: path.resolve(__dirname, 'servtrax-product-site/industry-plumbing.html'),
          pressure: path.resolve(__dirname, 'servtrax-product-site/industry-pressure-washing.html')
        }
      }
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
