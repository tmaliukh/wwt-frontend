/* eslint-disable i18next/no-literal-string */
import { useState } from 'react'

import { FilterModal } from '../../../components/FilterModal'
import { useSavedFilters } from '../../../store/filters'

export const App = () => {
	const savedFilters = useSavedFilters()
	const [open, setOpen] = useState(false)

	return (
		<section className="w-full p-6 max-w-4xl mx-auto">
			<div className="py-12 flex flex-col items-center">
				<h1 className="text-4xl text-gray-800 mb-6">
					WinWinTravel frontend test task
				</h1>
				<button
					onClick={() => setOpen(true)}
					className="rounded-md bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
				>
					Open Filters
				</button>
			</div>

			<div className="mt-8">
				<h2 className="mb-2 text-lg font-semibold text-gray-900">
					Selected filters
				</h2>
				<pre className="rounded-lg bg-gray-100 p-4 text-sm text-gray-800 overflow-x-auto">
					{JSON.stringify(savedFilters, null, 2)}
				</pre>
			</div>

			<FilterModal
				isOpen={open}
				onClose={() => setOpen(false)}
			/>
		</section>
	)
}
