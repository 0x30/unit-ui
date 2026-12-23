import { useI18n } from '@unit/core'
import { Button } from '@unit/ui'

export default function Basic() {
  const { t } = useI18n()
  return (
    <>
      <Button variant="primary">{t({ zh: '保存', en: 'Save' })}</Button>
      <Button>{t({ zh: '取消', en: 'Cancel' })}</Button>
      <Button disabled>{t({ zh: '删除', en: 'Delete' })}</Button>
    </>
  )
}
