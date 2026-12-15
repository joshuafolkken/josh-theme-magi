import { run_board_theme_addon_api, type Palette, type Sound } from '@joshuafolkken/kit/theme'

// The MAGI board's palette (joshuafolkken/kit#8917): a hard, short, lowish click a letter; a short
// confirming pair; a slow alarm of two tones — the kind and texture of its work's sound, never a
// melody or a figure of notes from it. Its letter and typed end are data: kit writes them out as its
// typing loop and typed-end WAVs (`run-board-theme-addons.ts`).

/* eslint-disable @typescript-eslint/no-magic-numbers -- a palette is its numbers: hz, ms and peaks */

const { beep, hiss, one } = run_board_theme_addon_api

const MAGI_HIGH = 880
const MAGI_LOW = 660

// The letter: a hard, short, lowish click, once a letter.
const MAGI_LETTER: Sound = {
	peak: 0.14,
	layers: [[beep(520, 8, 'square', { decay_ms: 3 })], [hiss(4, 2, 3)]],
}

// The typed end: the confirming pair.
const MAGI_CONFIRM: Sound = one(
	0.1,
	beep(1046, 40, 'sine'),
	beep(1318, 50, 'sine', { decay_ms: 40 }),
)

const MAGI: Palette = {
	name: 'magi',
	notice: {
		call: one(
			0.16,
			beep(MAGI_HIGH, 350, 'triangle'),
			beep(MAGI_LOW, 350, 'triangle'),
			beep(MAGI_HIGH, 350, 'triangle'),
			beep(MAGI_LOW, 350, 'triangle'),
		),
		bed: {
			peak: 0.07,
			from_gain: 0.5,
			pulse: {
				wave: 'triangle',
				hz: MAGI_HIGH,
				to_hz: MAGI_HIGH,
				alt_hz: MAGI_LOW,
				ms: 200,
				every_ms: 400,
				to_every_ms: 250,
			},
		},
		peak: {
			peak: 0.22,
			layers: [
				[beep(MAGI_HIGH, 400, 'triangle'), beep(MAGI_LOW, 400, 'triangle', { decay_ms: 300 })],
				[beep(110, 800, 'square', { decay_ms: 400 })],
			],
		},
		blink: { ...MAGI_CONFIRM, peak: 0.14 },
		close: one(0.12, beep(1318, 80, 'sine'), beep(1046, 160, 'sine', { decay_ms: 100 })),
	},
	row: {
		start: { ...MAGI_CONFIRM, peak: 0.11 },
		during: {
			peak: 0.06,
			from_gain: 1,
			pulse: {
				wave: 'triangle',
				hz: 600,
				to_hz: 1100,
				alt_hz: 1100,
				ms: 60,
				every_ms: 160,
				to_every_ms: 160,
			},
		},
		end: {
			peak: 0.11,
			layers: [
				[beep(1100, 250, 'sine', { decay_ms: 150 })],
				[beep(1650, 250, 'sine', { decay_ms: 150 })],
			],
		},
	},
	progress_end: MAGI_CONFIRM,
	appear: MAGI_CONFIRM,
	vanish: one(0.1, beep(MAGI_HIGH, 500, 'triangle', { to_hz: 220, decay_ms: 300 })),
}

const sound = {
	MAGI,
	MAGI_CONFIRM,
	MAGI_LETTER,
}

export { sound }
