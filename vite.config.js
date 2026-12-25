import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// a relative base lets the built page run from any folder of a web server
export default defineConfig({ base: './', plugins: [react()] });
