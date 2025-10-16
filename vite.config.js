import { defineConfig } from 'vite';
import shopify from 'vite-plugin-shopify';
import preact from '@preact/preset-vite';

export default defineConfig({
  plugins: [
    shopify({
      // Cấu hình cho Shopify Vite Plugin
      themeRoot: './',
      sourceCodeDir: 'frontend',
      entrypointsDir: 'frontend/entrypoints',
      // Enable tunnel để preview trên Shopify
      tunnel: true,
    }),
    preact({
      // Cấu hình cho Preact
      devToolsEnabled: true,
    }),
  ],
  esbuild: {
    // Enable JSX trong .js files
    loader: 'jsx',
    include: /frontend\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  resolve: {
    alias: {
      '@': '/frontend',
      '~': '/frontend',
    },
  },
  build: {
    // Tối ưu hóa cho production
    minify: 'esbuild', // Dùng esbuild thay vì terser
    emptyOutDir: false, // CRITICAL: Không xóa assets/ để giữ Dawn files
    rollupOptions: {
      output: {
        // Code splitting cho performance tốt hơn
        manualChunks: {
          'vendor-preact': ['preact'],
          'vendor-gsap': ['gsap'],
          'vendor-lenis': ['lenis'],
        },
      },
    },
  },
  server: {
    // Cấu hình dev server
    port: 5173,
    strictPort: true,
    hmr: {
      protocol: 'ws',
      host: 'localhost',
    },
  },
});
