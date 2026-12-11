import { useCallback, useState } from 'react'
import type { TreasureHuntConfig } from '../domain/challenge'
import { createInitialProgress, isValidProgress, type HuntProgress } from '../domain/progress'

const storageKey = (config: TreasureHuntConfig) => `christmas-hunt-v${config.storageVersion}`

function loadProgress(config: TreasureHuntConfig): HuntProgress {
  const fallback = createInitialProgress(config.storageVersion)
  try {
	const raw = window.localStorage.getItem(storageKey(config))
	if (!raw) return fallback
	const parsed: unknown = JSON.parse(raw)
	return isValidProgress(parsed, config) ? parsed : fallback
  } catch {
	return fallback
  }
}

export function useHuntProgress(config: TreasureHuntConfig) {
  const [progress, setProgress] = useState<HuntProgress>(() => loadProgress(config))
  const [transitionLocked, setTransitionLocked] = useState(false)

  const persist = useCallback((next: HuntProgress) => {
	setProgress(next)
	try {
	  window.localStorage.setItem(storageKey(config), JSON.stringify(next))
	} catch {
	  // The in-memory state remains usable when storage is unavailable.
	}
  }, [config])

  const start = useCallback(() => {
	if (transitionLocked) return
	persist({ ...progress, phase: 'challenge' })
  }, [persist, progress, transitionLocked])

  const submitChoice = useCallback((optionId: string): boolean => {
	if (transitionLocked || progress.phase !== 'challenge') return false
	const challenge = config.challenges[progress.challengeIndex]
	if (challenge?.kind !== 'choice') return false
	if (challenge.correctOptionId !== optionId) {
	  persist({ ...progress, incorrectAttempts: progress.incorrectAttempts + 1 })
	  return false
	}

	setTransitionLocked(true)
	persist({
	  ...progress,
	  phase: 'feedback',
	  completedIds: progress.completedIds.includes(challenge.id)
		? progress.completedIds
		: [...progress.completedIds, challenge.id],
	})
	return true
  }, [config, persist, progress, transitionLocked])

  const completeInteraction = useCallback(() => {
	if (transitionLocked || progress.phase !== 'challenge') return
	const challenge = config.challenges[progress.challengeIndex]
	if (challenge?.kind !== 'interaction') return

	setTransitionLocked(true)
	persist({
	  ...progress,
	  phase: 'feedback',
	  completedIds: progress.completedIds.includes(challenge.id)
		? progress.completedIds
		: [...progress.completedIds, challenge.id],
	})
  }, [config, persist, progress, transitionLocked])

  const continueFromFeedback = useCallback(() => {
	if (progress.phase !== 'feedback') return
	const isLast = progress.challengeIndex >= config.challenges.length - 1
	if (isLast) {
	  setTransitionLocked(true)
	  persist({ ...progress, phase: 'reveal', incorrectAttempts: 0 })
	  return
	}
	setTransitionLocked(false)
	persist({
	  ...progress,
	  phase: 'challenge',
	  challengeIndex: progress.challengeIndex + 1,
	  incorrectAttempts: 0,
	})
  }, [config.challenges.length, persist, progress])

  const restart = useCallback(() => {
	setTransitionLocked(false)
	persist(createInitialProgress(config.storageVersion))
  }, [config.storageVersion, persist])

  const unlockTransition = useCallback(() => setTransitionLocked(false), [])

  return { progress, transitionLocked, start, submitChoice, completeInteraction, continueFromFeedback, restart, unlockTransition }
}
