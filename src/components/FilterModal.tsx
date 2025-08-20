/* eslint-disable i18next/no-literal-string */
import { useMemo, useState } from 'react'

import { useQuery } from '@tanstack/react-query'

import type { FilterChoose, FilterItem } from '../shared/api/types/Filter'
import filterData from '../shared/temp/filterData.json'
import {
	buildSearchRequestFilter,
	createSelectedMapFromSearchRequest,
	useSavedFilters,
	useSetSavedFilters
} from '../store/filters'
import { ConfirmDialog } from './ConfirmDialog'
import { Modal } from './Modal'

type FilterResponse = {
	filterItems: FilterItem[]
}

const useFiltersData = () => {
	return useQuery<FilterResponse>({
		queryKey: ['filters'],
		queryFn: async () => filterData as unknown as FilterResponse
	})
}

const Group = ({
	group,
	selected,
	onToggle
}: {
	group: FilterChoose
	selected: Set<string>
	onToggle: (filterId: string, optionId: string) => void
}) => {
	return (
		<div className="mb-4">
			<div className="mb-4">
				<h4 className="text-xl text-gray-900">{group.name}</h4>
			</div>
			<ul className="flex flex-wrap">
				{group.options.map(opt => {
					const checked = selected.has(opt.id)
					return (
						<li
							key={opt.id}
							className="flex w-full md:w-1/3 mb-2"
						>
							<label className="flex items-start gap-3 w-full cursor-pointer">
								<input
									type="checkbox"
									className="mt-0.5 h-4 w-4"
									checked={checked}
									onChange={() => onToggle(group.id, opt.id)}
								/>
								<span className="grow">
									<span className="block text-sm font-medium text-gray-900">
										{opt.name}
									</span>
									{/* {opt.description ? (
										<span className="block text-xs text-gray-600">
											{opt.description}
										</span>
									) : null} */}
								</span>
							</label>
						</li>
					)
				})}
			</ul>
			<div className="h-0.5  bg-zinc-200 mb-4 mt-4"></div>
		</div>
	)
}

type FilterModalProps = {
	isOpen: boolean
	onClose: () => void
}

export const FilterModal = ({ isOpen, onClose }: FilterModalProps) => {
	const savedFilters = useSavedFilters()
	const setSavedFilters = useSetSavedFilters()
	const { data } = useFiltersData()

	const initialSelected = useMemo(
		() => createSelectedMapFromSearchRequest(savedFilters),
		[savedFilters]
	)
	const [selected, setSelected] =
		useState<Record<string, Set<string>>>(initialSelected)
	const [showConfirm, setShowConfirm] = useState(false)

	const onToggle = (filterId: string, optionId: string) => {
		setSelected(prev => {
			const next = { ...prev }
			const setForFilter = new Set(next[filterId] ?? [])
			if (setForFilter.has(optionId)) {
				setForFilter.delete(optionId)
			} else {
				setForFilter.add(optionId)
			}
			next[filterId] = setForFilter
			return next
		})
	}

	const onApply = () => setShowConfirm(true)
	const onConfirmApply = () => {
		setSavedFilters(buildSearchRequestFilter(selected))
		setShowConfirm(false)
		onClose()
	}
	const onCancelApply = () => setShowConfirm(false)

	const onReset = () => setSelected({})

	return (
		<>
			<Modal
				isOpen={isOpen}
				onClose={onClose}
				title="Filters"
			>
				<div className="max-h-[70dvh] overflow-y-auto pr-1">
					{data?.filterItems.map(group => (
						<Group
							key={group.id}
							group={group}
							selected={selected[group.id] ?? new Set()}
							onToggle={onToggle}
						/>
					))}
				</div>
				<div className="mt-6 flex justify-center">
					<div className="flex w-full justify-between">
						{/* <button
							onClick={onClose}
							className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
						>
							Cancel
						</button> */}
						<div></div>
						<div className="">
							<button
								onClick={onApply}
								className="rounded-md bg-orange-500 px-4 py-2 text-sm text-white hover:bg-blue-700"
							>
								Apply
							</button>
						</div>
						<div className="mr-0">
							<button
								className=" text-sm text-emerald-600 underline"
								onClick={onReset}
							>
								Clear all parameters
							</button>
						</div>
					</div>
				</div>
			</Modal>
			<ConfirmDialog
				isOpen={showConfirm}
				title="Do you want to apply new filter?"
				onConfirm={onConfirmApply}
				onCancel={onCancelApply}
			/>
		</>
	)
}
