import type { UserConfig } from 'vite'
import { ViteSSGPWA } from '@unplugin-pwa/vite/vite-ssg'
import Vue from '@vitejs/plugin-vue'
import Pages from 'vite-plugin-pages'

const config: UserConfig = {
  plugins: [
    Vue({
      include: [/\.vue$/, /\.md$/],
    }),
    Pages({
      extensions: ['vue', 'md'],
    }),
    ViteSSGPWA({
      minify: false,
      strategies: 'build-sw',
      registerType: 'autoUpdate',
      injectRegister: 'inline',
      swType: 'classic',
      // to avoid installing Rolldown and magicast
      buildSW: {
        mode: 'development',
        swSrc: 'src/sw.ts',
        inlineWorkboxRuntime: false,
      },
      devOptions: {
        enabled: true,
        type: 'classic',
      },
    }),
  ],
  ssgOptions: {
    script: 'async',
    formatting: 'prettify',
  },
}

export default config
