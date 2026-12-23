import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'

/** GitHub Pages 只认文件：有 guide/start.html，/guide/start 才能直接打开和刷新。 */
async function addPages(dist: string, routeTree: string) {
  const types = await readFile(routeTree, 'utf8')
  const paths = types.slice(types.indexOf('fullPaths:'), types.indexOf('fileRoutesByTo:'))
  for (const [, path] of paths.matchAll(/'\/([^']+)'/g)) {
    const file = join(dist, path + '.html')
    await mkdir(dirname(file), { recursive: true })
    await copyFile(join(dist, 'index.html'), file)
  }
}

await addPages('dist', 'src/routeTree.gen.ts')
await addPages('dist/demo', '../admin/src/routeTree.gen.ts')
// 其他地址都返回它，由官网提示找不到页面
await copyFile('dist/index.html', 'dist/404.html')
