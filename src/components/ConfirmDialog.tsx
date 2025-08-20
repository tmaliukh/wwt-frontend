/* eslint-disable i18next/no-literal-string */

type ConfirmDialogProps = {
	isOpen: boolean
	title: string
	description?: string
	onConfirm: () => void
	onCancel: () => void
}

export const ConfirmDialog = ({
	isOpen,
	title,
	onConfirm,
	onCancel
}: ConfirmDialogProps) => {
	if (!isOpen) {
		return null
	}
	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			<div
				className="absolute inset-0 bg-black/40"
				onClick={onCancel}
			/>
			<div className="relative z-10 w-full max-w-md rounded-xl bg-white p-6 shadow-xl animate-in fade-in zoom-in-95">
				<h3 className="mb-12 text-lgtext-gray-700 mx-auto w-fit">{title}</h3>
				<div className="flex justify-end gap-2">
					<button
						onClick={onCancel}
						className="rounded-md border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
					>
						Cancel
					</button>
					<button
						onClick={onConfirm}
						className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
					>
						Apply
					</button>
				</div>
			</div>
		</div>
	)
}
