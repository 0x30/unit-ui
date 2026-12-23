import { readFile } from 'node:fs/promises'
import { compile } from '@mdx-js/mdx'
import rehypeShiki from '@shikijs/rehype'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import remarkGfm from 'remark-gfm'
import { codeToHtml, createCssVariablesTheme } from 'shiki'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

// 代码高亮只用主题里的颜色，对应关系写在 doc.css
const theme = createCssVariablesTheme()

/** 文档正文用 MDX 写。import 时加上 ?code 得到高亮后的源码，效果和代码因此取自同一个文件。 */
const docs: Plugin = {
  name: 'docs',
  enforce: 'pre',
  async load(id) {
    if (!id.endsWith('?code')) return
    const file = id.slice(0, -'?code'.length)
    this.addWatchFile(file)
    const html = await codeToHtml((await readFile(file, 'utf8')).trim(), { lang: 'tsx', theme })
    return `export default ${JSON.stringify(html)}`
  },
  async transform(source, id) {
    if (!id.endsWith('.mdx')) return
    const file = await compile(source, {
      remarkPlugins: [remarkGfm],
      rehypePlugins: [[rehypeShiki, { theme, langs: ['css', 'sh', 'ts', 'tsx'] }]],
    })
    return String(file)
  },
}

export default defineConfig(({ isPreview }) => ({
  // GitHub Pages 的地址是 0x30.github.io/unit-ui/
  base: '/unit-ui/',
  // 预览时和 GitHub Pages 一样只认文件，漏生成的页面才测得出来
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [tanstackRouter({ autoCodeSplitting: true }), docs, react()],
  resolve: { tsconfigPaths: true },
}))
