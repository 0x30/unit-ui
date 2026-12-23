import { useI18n } from '@unit/core'
import { Button } from '@unit/ui'
import { Download } from 'lucide-react'

export default function Export() {
  const { t } = useI18n()
  return (
    <Button>
      <Download />
      {t({ zh: '导出', en: 'Export' })}
    </Button>
  )
}
