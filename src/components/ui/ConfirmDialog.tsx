'use client';

import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
	open: boolean;
	title: string;
	message: string;
	confirmLabel: string;
	onConfirm: () => void;
	onCancel: () => void;
}

export default function ConfirmDialog({
	open,
	title,
	message,
	confirmLabel,
	onConfirm,
	onCancel
}: ConfirmDialogProps) {
	const ref = useRef<HTMLDialogElement>(null);

	useEffect(() => {
		const dialog = ref.current;
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		if (!open && dialog.open) dialog.close();
	}, [open]);

	return (
		<dialog
			ref={ref}
			onClose={onCancel}
			className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-0 shadow-xl backdrop:bg-black/40"
		>
			<div className="p-6">
				<h2 className="font-display text-xl font-extrabold text-text">
					{title}
				</h2>
				<p className="mt-2 text-sm text-text/75">{message}</p>
				<div className="mt-6 flex justify-end gap-3">
					<button
						type="button"
						onClick={onCancel}
						autoFocus
						className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-50"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={onConfirm}
						className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
					>
						{confirmLabel}
					</button>
				</div>
			</div>
		</dialog>
	);
}