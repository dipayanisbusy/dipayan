import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // BASE PATH: './' works for any GitHub Pages repository name.
  // You can also set it explicitly, e.g. '/portfolio/' for
  // https://yourname.github.io/portfolio/
  base: '/dipayan/',
});
