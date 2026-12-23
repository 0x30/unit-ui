import type { AccessDefinition } from './access.ts'

/** 应用扩展这个接口，框架据此得到权限码、登录信息和语言的准确类型。 */
export interface Register {}

/** init 的返回值至少带上当前用户的权限码。 */
interface BaseSession {
  permissions: readonly string[]
}

export type Permission = Register extends { access: AccessDefinition<infer Code> } ? Code : string

export type Session = Register extends { init: () => Promise<infer S> }
  ? NonNullable<S> & BaseSession
  : BaseSession

export type Locale = Register extends { locales: readonly (infer L extends string)[] } ? L : string

/** 界面文字。每种语言都要写，漏一种就是类型错误。 */
export type Text = Readonly<Record<Locale, string>>
