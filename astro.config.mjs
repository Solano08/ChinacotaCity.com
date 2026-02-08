import { defineConfig } from 'astro/config';

export default defineConfig({
  devToolbar: { enabled: false },
  vite: {
    server: {
      port: 5174,
      open: true,
    },
  },
});
