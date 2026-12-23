declare module '*.mdx' {
  import type { ComponentType, ReactNode } from 'react'

  export default function Content(props: {
    components: Readonly<Record<string, ComponentType<never>>>
  }): ReactNode
}
