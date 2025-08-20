import { useStore } from 'zustand'
import { createStore } from 'zustand/vanilla'

import { FilterType } from '@/shared/api/types/Filter'
import type { SearchRequestFilter } from '@/shared/api/types/SearchRequest/SearchRequestFilter'

type FiltersState = {
	savedFilters: SearchRequestFilter
	setSavedFilters: (filters: SearchRequestFilter) => void
	clear: () => void
}

export const filtersStore = createStore<FiltersState>()(set => ({
	savedFilters: [],
	setSavedFilters: filters => set({ savedFilters: filters }),
	clear: () => set({ savedFilters: [] })
}))

export const useFiltersStore = <T>(selector: (state: FiltersState) => T) =>
	useStore(filtersStore, selector)

export const useSavedFilters = () =>
	useStore(filtersStore, item => item.savedFilters)
export const useSetSavedFilters = () =>
	useStore(filtersStore, item => item.setSavedFilters)

export const buildSearchRequestFilter = (
	selected: Record<string, Set<string>>
): SearchRequestFilter => {
	return Object.entries(selected)
		.map(([filterId, optionIds]) => ({
			id: filterId,
			type: FilterType.OPTION,
			optionsIds: Array.from(optionIds)
		}))
		.filter(item => item.optionsIds.length > 0)
}

export const createSelectedMapFromSearchRequest = (
	filters: SearchRequestFilter
): Record<string, Set<string>> => {
	const map: Record<string, Set<string>> = {}
	for (const group of filters) {
		map[group.id] = new Set(group.optionsIds)
	}
	return map
}
