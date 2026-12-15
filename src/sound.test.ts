import { describe, expect, it } from 'vitest'
import { sound } from './sound'

// The MAGI add-on's sound, as data: its palette, and the letter and end its typing is written from.

const { MAGI, MAGI_CONFIRM, MAGI_LETTER } = sound

describe('sound', () => {
	it('names the palette after the theme', () => {
		expect(MAGI.name).toBe('magi')
	})

	it('ends a PROGRESS, appears and types its line’s end with the confirming pair', () => {
		expect(MAGI.progress_end).toBe(MAGI_CONFIRM)
		expect(MAGI.appear).toBe(MAGI_CONFIRM)
		expect(MAGI.notice.ms).toBeUndefined()
	})

	it('types each letter as a hard click over a breath of noise, at the built-in’s peak', () => {
		expect(MAGI_LETTER.layers).toHaveLength(2)
		expect(MAGI_LETTER.peak).toBe(0.14)
	})
})
