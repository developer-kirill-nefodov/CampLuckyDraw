import { AnimatePresence, motion } from 'framer-motion'
import { PartyPopper } from 'lucide-react'
import { useI18n } from '../i18n'

export default function WinnerStage({ winner, onClose }) {
  const { t } = useI18n()
  return (
    <AnimatePresence>
      {winner && (
        <motion.div
          className="fixed inset-0 z-50 flex cursor-pointer select-none flex-col items-center justify-center bg-black/85 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          title={t('winner.closeTitle')}
        >
          <motion.div
            className="flex items-center gap-4 text-5xl font-extrabold text-yellow-300 drop-shadow-[0_3px_12px_rgba(0,0,0,0.6)] md:text-6xl"
            initial={{ scale: 0, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.05 }}
          >
            <PartyPopper className="h-12 w-12" />
            {t('winner.title')}
            <PartyPopper className="h-12 w-12 -scale-x-100" />
          </motion.div>

          <motion.div
            className="gold-frame animate-glow-pulse mt-6 aspect-square h-[58vh] max-h-[720px] overflow-hidden rounded-[2rem] shadow-2xl"
            initial={{ scale: 0.25, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.25, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          >
            <img
              src={winner.imageUrl}
              alt={winner.name}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </motion.div>

          <motion.div
            className="mt-6 max-w-[90vw] truncate rounded-2xl bg-yellow-400 px-10 py-3 text-center text-3xl font-extrabold text-indigo-900 shadow-lg md:text-4xl"
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.15 }}
          >
            {winner.name}
          </motion.div>

          <p className="mt-6 animate-pulse text-lg text-white/70">
            {t('winner.close')}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
