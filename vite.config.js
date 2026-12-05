import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

function attachStylesheet() {
  return {
    name: 'attach-stylesheet',
    closeBundle() {
      const file = resolve('dist/jdbnet-ui.js')
      const code = readFileSync(file, 'utf8')
      const statement = "import './jdbnet-ui.css'\n"
      if (!code.startsWith(statement)) writeFileSync(file, statement + code)

      const cssFile = resolve('dist/jdbnet-ui.css')
      const css = readFileSync(cssFile, 'utf8')
      writeFileSync(cssFile, css.replaceAll('url(../', 'url(./'))
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [vue(), attachStylesheet()],
  build: {
    lib: {
      entry: resolve('src/index.js'),
      name: 'JdbnetUI',
      fileName: 'jdbnet-ui',
      formats: ['es'],
      cssFileName: 'jdbnet-ui',
    },
    rollupOptions: {
      external: ['vue', 'vue-router', '@lucide/vue'],
    },
  },
})
