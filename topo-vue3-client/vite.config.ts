import { fileURLToPath, URL } from 'node:url'

import { defineConfig, mergeConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import vueDevTools from 'vite-plugin-vue-devtools'
import VitePluginDirList from 'vite-plugin-vite3-dir-list'

// https://vite.dev/config/
export default defineConfig(async (oldConfig) => {
  const newConfig = {
    plugins: [
      VitePluginDirList(), //
      vue(),
      vueJsx(),
      // vueDevTools(),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      host: true,
    },
  }
  return mergeConfig(oldConfig, newConfig)
})
