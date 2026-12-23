import { useState } from 'react'

/** 记在浏览器里的个人偏好。没有记录，或记录的值已经不在可选范围时，用 fallback。 */
export function usePreference<T extends string>(
  name: string,
  options: readonly T[],
  fallback: () => T,
): [value: T, save: (value: T) => void] {
  const key = `unit.${name}`
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key)
    return options.find((option) => option === saved) ?? fallback()
  })
  const save = (next: T) => {
    localStorage.setItem(key, next)
    setValue(next)
  }
  return [value, save]
}
