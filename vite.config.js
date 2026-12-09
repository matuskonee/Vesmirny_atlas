import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
// base './' zabezpečí správne cesty na GitHub Pages
export default defineConfig({ base: './', plugins: [vue()] })
