import type { Permission, Session, Text } from './register.ts'

type AccessModules = Readonly<
  Record<string, { readonly label: Text; readonly actions: Readonly<Record<string, Text>> }>
>

type CodeOf<M extends AccessModules> = {
  [K in keyof M & string]: `${K}.${keyof M[K]['actions'] & string}`
}[keyof M & string]

export interface PermissionGroup<Code extends string = string> {
  readonly module: string
  readonly label: Text
  readonly permissions: readonly { readonly code: Code; readonly label: Text }[]
}

export interface AccessDefinition<Code extends string = string> {
  /** 按模块分组的清单，角色授权页直接渲染，也用来导出给后端。 */
  readonly groups: readonly PermissionGroup<Code>[]
  readonly codes: readonly Code[]
}

/** 准入条件：所有人可见、登录即可，或需要某个权限。 */
export type Requirement = 'public' | 'signedIn' | Permission

export function defineAccess<M extends AccessModules>(modules: M): AccessDefinition<CodeOf<M>> {
  const groups = Object.entries(modules).map(([module, { label, actions }]) => ({
    module,
    label,
    permissions: Object.entries(actions).map(([action, actionLabel]) => ({
      code: `${module}.${action}` as CodeOf<M>,
      label: actionLabel,
    })),
  }))
  return { groups, codes: groups.flatMap((group) => group.permissions.map(({ code }) => code)) }
}

export function can(session: Session | null, requirement: Requirement): boolean {
  if (requirement === 'public') return true
  if (!session) return false
  return requirement === 'signedIn' || session.permissions.includes(requirement)
}
