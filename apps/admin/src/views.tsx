import { Link } from '@tanstack/react-router'
import type { AnyRoute } from '@tanstack/react-router'
import type { AppOptions } from '@unit/core'

export const views: AppOptions<AnyRoute>['views'] = {
  pending: () => <p>加载中…</p>,
  error: ({ error, retry }) => (
    <section role="alert">
      <h1>页面没有加载出来</h1>
      <p>{error.message}</p>
      <button onClick={retry}>重试</button>
    </section>
  ),
  notFound: () => (
    <section>
      <h1>没有找到这个页面</h1>
      <Link to="/">回到首页</Link>
    </section>
  ),
  forbidden: () => (
    <section>
      <h1>你没有权限打开这个页面</h1>
      <p>需要的话，请联系管理员开通。</p>
    </section>
  ),
}
