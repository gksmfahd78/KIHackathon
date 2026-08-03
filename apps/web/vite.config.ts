import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command, mode }) => {
  const envDir = '../..';
  const env = loadEnv(mode, envDir, '');
  if (command === 'serve' && !env.API_URL) throw new Error('API_URL is required to start the web development server');

  return {
    plugins: [react()],
    envDir,
    server: env.API_URL ? { proxy: { '/api': new URL(env.API_URL).origin } } : undefined,
  };
});
