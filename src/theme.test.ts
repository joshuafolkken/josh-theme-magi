import { readFileSync } from 'node:fs'
import { run_board_theme_addon_testing } from '@joshuafolkken/kit/theme/testing'
import { describe, expect, it } from 'vitest'
import { ADDON } from './index'
import { theme } from './theme'

// joshuafolkken/kit#8917: the MAGI theme draws the confirmed theme demo's frames (theme 7), the snaps
// taken from kit's while it still had the theme built in.

const {
	HOST,
	demo_factory_of,
	expect_demo_check,
	expect_demo_snaps,
	expect_level_at_edge,
	level_moved,
	snaps_of,
} = run_board_theme_addon_testing
const SNAPS = snaps_of(readFileSync(new URL('__snapshots__/magi-snaps.jsonl.gz', import.meta.url)))
// `LEVELS.magi` and `ALLOWANCES.magi` of kit's `run-board-theme-demo-allowance-fixture.ts`.
const LEVELS = {
	magi: /CONDITION [A-Z]+|MAGI DELIBERATING|POWER CUT|RESULT \d\/3 PASSED/u,
} as const
const ALLOWANCES = { magi: level_moved(LEVELS.magi) } as const
const DEMO_SNAP_COUNT = 72

describe('theme.theme', () => {
	it('matches the demo', () => {
		expect(SNAPS).toHaveLength(DEMO_SNAP_COUNT)
		expect_demo_snaps(demo_factory_of(ADDON), SNAPS, ALLOWANCES.magi)
	})

	it('ends its level display at the rule’s right end', () => {
		expect(() => {
			expect_level_at_edge(ADDON.factory, SNAPS, LEVELS.magi)
		}).not.toThrow()
	})

	it('builds every frame', () => {
		expect(() => {
			expect_demo_check(ADDON.factory)
		}).not.toThrow()
	}, 60_000)

	it('leaves its board unnamed, kit’s to name, and names its capitals and spinner as the demo does', () => {
		const module = theme.theme(HOST.api)

		expect(module.name).toBe('MAGI')
		expect(module.board).toBeUndefined()
		expect(module.capitals).toBe(true)
		expect(module.spinner).toBe('┤┘┴└├┌┬┐')
		expect(module.opening?.ticks).toBe(126)
		expect(module.ending?.ticks).toBe(100)
	})

	it('hands the host one frozen colors value, the same on every build', () => {
		const { colors } = theme.theme(HOST.api)

		expect(Object.isFrozen(colors)).toBe(true)
		expect(theme.theme(HOST.api).colors).toBe(colors)
	})
})

describe('theme.kit_of', () => {
	it('places the three panels in their triangle inside the panel', () => {
		const { px, edge } = HOST.layout
		const kit = theme.kit_of(HOST.api)

		const low_w = Math.floor((HOST.layout.pw - 2) / 2)

		expect(kit.panels.map(({ x, w }) => [x, x + w])).toStrictEqual([
			[edge - low_w, edge],
			[px + 15, edge - 15],
			[px, px + low_w],
		])
		expect(kit.panels.map(({ y }) => y)).toStrictEqual([9, 5, 9])
		expect(kit.sync_end).toBe(px - 1)
		expect(kit.sync_w).toBe(px - 4)
	})
})
