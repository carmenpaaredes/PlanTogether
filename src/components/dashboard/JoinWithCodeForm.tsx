'use client';

import { useState, useTransition } from 'react';

import { joinWithCode } from '@/app/(plans)/manage/actions';
import Spinner from '@/components/ui/Spinner';
import { useToast } from '@/components/ui/Toast';
import { useDashboardNavigate } from './DashboardTabs';

export default function JoinWithCodeForm() {
	const [code, setCode] = useState('');
	const [error, setError] = useState<string | null>(null);
	const [pending, startTransition] = useTransition();
	const toast = useToast();
	const navigate = useDashboardNavigate();

	function handleSubmit(event: React.FormEvent) {
		event.preventDefault();
		startTransition(async () => {
			const result = await joinWithCode(code);
			if (!result.ok) {
				setError(result.message);
				return;
			}
			setCode('');
			setError(null);
			toast('success', result.message);
			navigate('/manage?tab=joined', 'joined');
		});
	}

	return (
		<form onSubmit={handleSubmit} className="mt-4" noValidate>
			<label htmlFor="join-code" className="mb-1 block text-sm font-semibold">
				Join a private plan with a code
			</label>
			<div className="flex gap-2">
				<input
					id="join-code"
					value={code}
					onChange={e => {
						setCode(e.target.value);
						if (error) setError(null);
					}}
					placeholder="e.g. A8F3C2D1"
					aria-invalid={error ? true : undefined}
					aria-describedby={error ? 'join-code-error' : undefined}
					className={
						'min-w-0 flex-1 rounded-xl border bg-white px-4 py-2 uppercase outline-none placeholder:normal-case focus:border-secondary ' +
						(error ? 'border-red-400' : 'border-gray-200')
					}
				/>
				<button
					type="submit"
					disabled={pending || code.trim() === ''}
					className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm text-white hover:bg-secondary disabled:opacity-50"
				>
					{pending && <Spinner />}
					{pending ? 'Joining…' : 'Join'}
				</button>
			</div>
			{error && (
				<p id="join-code-error" className="mt-2 text-sm text-red-600">
					{error}
				</p>
			)}
		</form>
	);
}