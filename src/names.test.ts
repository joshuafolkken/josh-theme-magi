import { describe, expect, it } from 'vitest'
import { ADDON } from './index'

// The MAGI add-on's names, read by kit's names table, and its opening's line.

describe('ADDON', () => {
	it('names the board magi, also read as evangelion and eva', () => {
		expect({ value: ADDON.value, aliases: ADDON.aliases }).toStrictEqual({
			value: 'magi',
			aliases: ['evangelion', 'eva'],
		})
	})

	it('types the opening’s title at the board’s letter pace', () => {
		expect(ADDON.def.intro).toStrictEqual({ line: 'MAGI SYSTEM START-UP', letter_ms: 50 })
	})
})
