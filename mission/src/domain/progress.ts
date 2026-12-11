import type { TreasureHuntConfig } from './challenge'

export type HuntPhase = 'welcome' | 'challenge' | 'feedback' | 'reveal'

export type HuntProgress = {
  storageVersion: number
  phase: HuntPhase
  challengeIndex: number
  completedIds: string[]
  incorrectAttempts: number
}

export const createInitialProgress = (storageVersion: number): HuntProgress => ({
  storageVersion,
  phase: 'welcome',
  challengeIndex: 0,
  completedIds: [],
  incorrectAttempts: 0,
})

export function isValidProgress(value: unknown, config: TreasureHuntConfig): value is HuntProgress {
  if (!value || typeof value !== 'object') return false
  const progress = value as Partial<HuntProgress>
  if (progress.storageVersion !== config.storageVersion) return false
  if (!['welcome', 'challenge', 'feedback', 'reveal'].includes(progress.phase ?? '')) return false
  if (!Number.isInteger(progress.challengeIndex)) return false
  if ((progress.challengeIndex ?? -1) < 0 || (progress.challengeIndex ?? 0) >= config.challenges.length) {
	if (progress.phase !== 'reveal') return false
  }
  if (!Array.isArray(progress.completedIds)) return false
  if (!progress.completedIds.every((id) => config.challenges.some((challenge) => challenge.id === id))) return false
  if (!Number.isInteger(progress.incorrectAttempts) || (progress.incorrectAttempts ?? -1) < 0) return false
  return true
}
