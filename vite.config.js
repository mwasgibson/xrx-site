import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub project Pages: https://mwasgibson.github.io/xrx-site/
// Local / production domain root: set GITHUB_PAGES only in the Pages workflow.
const base = process.env.GITHUB_PAGES === 'true' ? '/xrx-site/' : '/';

export default defineConfig({
  base,
  plugins: [react()],
});
