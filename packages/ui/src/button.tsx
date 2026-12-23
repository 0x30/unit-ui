import { useAccess } from '@unit/core'
import type { Requirement } from '@unit/core'
import type { ComponentProps } from 'react'
import './button.css'

export interface ButtonProps extends ComponentProps<'button'> {
  /** 主要操作用 primary，一个区域只放一个。 */
  variant?: 'primary'
  /** 点它需要的权限，没有权限的人看不到这个按钮。 */
  access?: Requirement
}

/** 其他属性和原生 button 一样。 */
export function Button({ variant, access = 'public', className, ...props }: ButtonProps) {
  const { can } = useAccess()
  if (!can(access)) return null
  return (
    <button
      type="button"
      {...props}
      className={className ? `unit-button ${className}` : 'unit-button'}
      data-variant={variant}
    />
  )
}
