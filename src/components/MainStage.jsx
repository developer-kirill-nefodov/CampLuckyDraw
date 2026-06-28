import { ImagePlus, PartyPopper, CheckCircle2 } from 'lucide-react'
import { useI18n } from '../i18n'

export default function MainStage({ participantsCount, activeCount }) {
  const { t } = useI18n()

  let icon = <ImagePlus className="h-20 w-20" />
  let title = t('stage.loadFirst.title')
  let subtitle = t('stage.loadFirst.subtitle')

  if (participantsCount > 0 && activeCount === 0) {
    icon = <CheckCircle2 className="h-20 w-20 text-yellow-300" />
    title = t('stage.allWon.title')
    subtitle = t('stage.allWon.subtitle')
  } else if (participantsCount > 0) {
    icon = <PartyPopper className="h-20 w-20 text-yellow-300" />
    title = t('stage.ready.title')
    subtitle = t('stage.ready.subtitle')
  }

  return (
    <div className="glass flex aspect-square h-[clamp(160px,34vh,460px)] flex-col items-center justify-center gap-4 rounded-3xl border-4 border-dashed border-white/30 px-6 text-center">
      {icon}
      <p className="text-2xl font-bold">{title}</p>
      <p className="text-white/80">{subtitle}</p>
    </div>
  )
}
