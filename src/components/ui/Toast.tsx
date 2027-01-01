'use client';

import { createContext, useCallback, useContext, useState } from 'react';

type ToastType = 'success' | 'error';
type Toast = { id: number; type: ToastType; message: string };

const ToastContext = createContext<(type: ToastType, message: string) => void>(
	() => {}
);

export function ToastProvider({ children }: { children: React.ReactNode }) {
	const [toasts, setToasts] = useState<Toast[]>([]);

	const dismiss = useCallback((id: number) => {
		setToasts(current => current.filter(t => t.id !== id));
	}, []);

	const show = useCallback(
		(type: ToastType, message: string) => {
			const id = Date.now() + Math.random();
			setToasts(current => [...current, { id, type, message }]);
			setTimeout(() => dismiss(id), 4000);
		},
		[dismiss]
	);

	return (
		<ToastContext value={show}>
			{children}
			<div
				aria-live="polite"
				className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex flex-col items-center gap-2 px-4"
			>
				{toasts.map(toast => (
					<div
						key={toast.id}
						role={toast.type === 'error' ? 'alert' : 'status'}
						className={
							'pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium shadow-lg ' +
							(toast.type === 'success'
								? 'bg-primary text-white'
								: 'border border-red-200 bg-red-50 text-red-700')
						}
					>
						<span aria-hidden>{toast.type === 'success' ? '✓' : '!'}</span>
						<span className="flex-1">{toast.message}</span>
						<button
							type="button"
							onClick={() => dismiss(toast.id)}
							aria-label="Dismiss notification"
							className="opacity-70 hover:opacity-100"
						>
							✕
						</button>
					</div>
				))}
			</div>
		</ToastContext>
	);
}

export function useToast() {
	return useContext(ToastContext);
}