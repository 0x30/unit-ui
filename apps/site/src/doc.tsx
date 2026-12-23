import { Link } from '@tanstack/react-router'
import type { LinkProps } from '@tanstack/react-router'
import { useI18n } from '@unit/core'
import type { Locale } from '@unit/core'
import type { ComponentProps, ReactNode } from 'react'
import './doc.css'

/** 上面是效果，下面是代码。 */
function Demo({ code, children }: { code: string; children: ReactNode }) {
  return (
    <div className="demo">
      <div>{children}</div>
      <div dangerouslySetInnerHTML={{ __html: code }} />
    </div>
  )
}

/** MDX 里可以直接用的组件。站内链接从 / 写起，不带部署的前缀。 */
const components = {
  Demo,
  a: ({ href = '', children }: ComponentProps<'a'>) =>
    href.startsWith('/') ? (
      <Link to={href as LinkProps['to']}>{children}</Link>
    ) : (
      <a href={href}>{children}</a>
    ),
  table: (props: ComponentProps<'table'>) => (
    <div className="scroll">
      <table {...props} />
    </div>
  ),
}

type Content = (props: { components: typeof components }) => ReactNode

/** 文档页。每种语言各写一份 MDX，漏写一种就是类型错误。 */
export const doc = (pages: Readonly<Record<Locale, Content>>) =>
  function Doc() {
    const Page = pages[useI18n().locale]
    return (
      <article className="doc">
        <Page components={components} />
      </article>
    )
  }
