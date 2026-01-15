import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // The third parameter '' ensures we load ALL env vars, not just those with VITE_ prefix,
  // allowing process.env.API_KEY to work as written in your service files.
  const env = loadEnv(mode, '.', '');
  
  return {
    plugins: [react()],
    define: {
      // Expose env variables to the client-side code
      'process.env': env
    }
  };
});