import { describe, expect, it } from 'vitest'
import { treasureHuntConfig } from '../config/treasureHunt'
import { validateConfig } from './challenge'
import { createInitialProgress, isValidProgress } from './progress'

describe('treasure hunt configuration', () => {
  it('validates the configured challenge sequence', () => {
	expect(() => validateConfig(treasureHuntConfig)).not.toThrow()
  })

  it('contains five stable challenges', () => {
	expect(treasureHuntConfig.challenges).toHaveLength(5)
  })

  it('creates a welcome state', () => {
	expect(createInitialProgress(1).phase).toBe('welcome')
  })

  it('accepts and rejects progress deterministically', () => {
	expect(isValidProgress(createInitialProgress(1), treasureHuntConfig)).toBe(true)
	expect(isValidProgress({ ...createInitialProgress(1), storageVersion: 999 }, treasureHuntConfig)).toBe(false)
  })
})
