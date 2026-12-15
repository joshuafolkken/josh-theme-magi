import type { ThemeAddon } from '@joshuafolkken/kit/theme'
import { data } from './data'
import { sound } from './sound'
import { theme } from './theme'

// The package's one export kit reads: the MAGI theme as an add-on — its names, its row of the theme
// definitions as data and its factory.

const { MAGI_OPEN, TITLE_LETTER_MS } = data
const { MAGI, MAGI_CONFIRM, MAGI_LETTER } = sound

const ADDON: ThemeAddon<'magi'> = {
	api: 1,
	value: 'magi',
	aliases: ['evangelion', 'eva'],
	def: {
		// The opening types its own title, so its sound counts that title's letters.
		intro: { line: MAGI_OPEN.title, letter_ms: TITLE_LETTER_MS },
		sound: { palette: MAGI, letter: MAGI_LETTER, end: MAGI_CONFIRM },
	},
	factory: theme.theme,
}

export { ADDON }
