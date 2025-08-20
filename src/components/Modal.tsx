import { PropsWithChildren, useEffect } from 'react'

type ModalProps = PropsWithChildren<{
	isOpen: boolean
	onClose: () => void
	title?: string
}>

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose()
			}
		}
		if (isOpen) {
			window.addEventListener('keydown', onKey)
		}
		return () => window.removeEventListener('keydown', onKey)
	}, [isOpen, onClose])

	if (!isOpen) {
		return null
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center">
			<div
				className="absolute inset-0 bg-black/40"
				onClick={onClose}
			/>
			<div className="relative z-10 w-full max-w-6xl rounded-xl bg-white p-6 shadow-xl animate-in fade-in zoom-in-95">
				<div className="flex justify-between">
					<div></div>
					<h2 className="mb-4 text-4xl font-medium text-gray-900 mx-auto w-fit">
						{title}
					</h2>
					<img
						src="../../public/close-icon.svg"
						alt="close"
						onClick={onClose}
						className="w-8 h-8 cursor-pointer"
					/>
				</div>

				<div className="h-0.5  bg-zinc-200 mb-4 mt-4"></div>
				{children}
			</div>
		</div>
	)
}
