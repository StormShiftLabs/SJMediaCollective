import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { fileURLToPath, URL } from "node:url";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// Increase Node.js memory limit for large builds
process.env.NODE_OPTIONS = process.env.NODE_OPTIONS || '--max-old-space-size=8192';

export default defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./client/src", import.meta.url)),
      "@shared": fileURLToPath(new URL("./shared", import.meta.url)),
      "@assets": fileURLToPath(new URL("./attached_assets", import.meta.url)),
    },
  },
  root: fileURLToPath(new URL("./client", import.meta.url)),
  base: "./", // Use relative paths for local serving
  build: {
    outDir: fileURLToPath(new URL("./dist/public", import.meta.url)),
    emptyOutDir: true,
    // More aggressive optimizations for large asset builds
    assetsInlineLimit: 1024, // Only inline very small assets
    minify: 'esbuild', // Use esbuild for faster minification
    // Increase timeout for large file operations
    rollupOptions: {
      // Increase timeout for file operations
      external: [],
      output: {
        // Separate large assets into their own chunks
        assetFileNames: (assetInfo) => {
          const extType = assetInfo.name?.split('.').at(1);
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType ?? '')) {
            return `assets/images/[name]-[hash][extname]`;
          }
          return `assets/[name]-[hash][extname]`;
        },
        // Optimize chunk splitting - avoid circular dependencies
        manualChunks: (id) => {
          if (id.includes('node_modules')) {
            // Put React and React-DOM in the same chunk to avoid circular imports
            if (id.includes('react') || id.includes('react-dom') || id.includes('scheduler')) {
              return 'vendor-react';
            }
            // Keep Radix UI separate but ensure no circular deps
            if (id.includes('@radix-ui')) {
              return 'vendor-radix';
            }
            // All other vendor deps
            return 'vendor';
          }
        },
      },
    },
    // Increase chunk size warning limit for large assets
    chunkSizeWarningLimit: 3000,
    // Optimize for faster builds
    target: 'esnext',
    cssCodeSplit: false, // Disable CSS code splitting to reduce complexity
    sourcemap: false, // Disable sourcemaps for faster builds
    // Increase build timeout for large assets
    buildTimeout: 300000, // 5 minutes timeout
    // Optimize asset copying - skip large assets during build
    copyPublicDir: false,
  },
  // Optimize asset handling
  assetsInclude: ['**/*.jpg', '**/*.jpeg', '**/*.png', '**/*.gif', '**/*.svg'],
  // Optimize for large asset collections
  optimizeDeps: {
    include: ['react', 'react-dom'],
    exclude: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu'],
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
