import { useState } from 'react'

import Header from './components/Header'
import Controls from './components/Controls'
import MainStage from './components/MainStage'
import BackgroundDecorations from './components/BackgroundDecorations'
import WinnerStage from './components/WinnerStage'
import ParticipantGrid from './components/participants/ParticipantGrid'
import SettingsMenu from './components/settings/SettingsMenu'
import RollSlider from './components/slider/RollSlider'
import RollSettingsDialog from './components/rollSettings/RollSettingsDialog'

import { useParticipants } from './hooks/useParticipants'
import { useRollSettings } from './hooks/useRollSettings'
import { useFullscreen } from './hooks/useFullscreen'
import { useAudioUnlock } from './hooks/useAudioUnlock'
import { useSound } from './hooks/useSound'
import { useDraw } from './hooks/useDraw'
import { useI18n } from './i18n'

export default function App() {
  const { t } = useI18n()

  const participants = useParticipants()
  const { rollSettings, setRollSettings } = useRollSettings()
  const { isFullscreen, toggleFullscreen } = useFullscreen()
  const { soundEnabled, toggleSound } = useSound()
  useAudioUnlock()

  const draw = useDraw({
    activeParticipants: participants.activeParticipants,
    participants: participants.participants,
    winnerIds: participants.winnerIds,
    rollSettings,
    onWin: participants.addWinner,
    soundEnabled,
  })

  const [settingsOpen, setSettingsOpen] = useState(false)
  const [rollSettingsOpen, setRollSettingsOpen] = useState(false)

  const handleReset = () => {
    if (draw.isRolling) return
    if (!window.confirm(t('confirm.reset'))) return
    participants.resetWinners()
    draw.closeWinner()
  }

  const handleClearAll = () => {
    if (draw.isRolling) return
    if (!window.confirm(t('confirm.clearAll'))) return
    participants.clearAll()
    draw.closeWinner()
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <BackgroundDecorations />

      <div
        className={`flex min-h-0 flex-1 flex-col transition-all duration-500 ${
          draw.isRolling ? 'pointer-events-none scale-[0.98] blur-md brightness-75' : ''
        }`}
      >
        <div className="shrink-0">
          <Header
            total={participants.participants.length}
            remaining={participants.activeParticipants.length}
            onOpenSettings={() => setSettingsOpen(true)}
          />

          <Controls
            onStart={draw.start}
            canStart={participants.activeParticipants.length > 0}
            isRolling={draw.isRolling}
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-4 px-6 pb-6">
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <MainStage
              participantsCount={participants.participants.length}
              activeCount={participants.activeParticipants.length}
            />
          </div>

          <div className="flex shrink-0">
            <ParticipantGrid
              participants={participants.participants}
              winnerIds={participants.winnerIds}
            />
          </div>
        </div>
      </div>

      {draw.showSlider && draw.roll && (
        <RollSlider
          pool={draw.roll.pool}
          winner={draw.roll.winner}
          decoy={draw.roll.decoy}
          settings={draw.roll.settings}
          soundEnabled={soundEnabled}
          onFinish={draw.finish}
        />
      )}

      <SettingsMenu
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onUpload={participants.addParticipants}
        onOpenRollSettings={() => setRollSettingsOpen(true)}
        onFullscreen={toggleFullscreen}
        onReset={handleReset}
        onClearAll={handleClearAll}
        isFullscreen={isFullscreen}
        isRolling={draw.isRolling}
        hasWinners={participants.winners.length > 0}
        hasParticipants={participants.participants.length > 0}
        participants={participants.participants}
        winnerIds={participants.winnerIds}
        onToggleWinner={participants.toggleWinner}
        onDeleteParticipant={participants.removeParticipant}
        onRename={participants.renameParticipant}
      />

      <RollSettingsDialog
        open={rollSettingsOpen}
        onClose={() => setRollSettingsOpen(false)}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        settings={rollSettings}
        onChange={setRollSettings}
      />

      <WinnerStage winner={draw.finalWinner} onClose={draw.closeWinner} />
    </div>
  )
}
