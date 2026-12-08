'use client';

import { useActionState, useState } from 'react';

import { createPlan } from './actions';

const inputClass =
	'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-secondary';

export default function CreatePage() {
	const [state, formAction] = useActionState(createPlan, null);

	// list of activities that the user has added
	const [activities, setActivities] = useState<
		{ title: string; startsAt: string }[]
	>([]);

	function addActivity() {
		setActivities([...activities, { title: '', startsAt: '' }]);
	}

	function removeActivity(index: number) {
		setActivities(activities.filter((_, i) => i !== index));
	}

	function updateActivity(
		index: number,
		field: 'title' | 'startsAt',
		value: string
	) {
		setActivities(
			activities.map((a, i) => (i === index ? { ...a, [field]: value } : a))
		);
	}

	return (
		<main className="min-h-screen bg-background p-8">
			<h1 className="mt-8 text-3xl font-bold text-text">Create Plan</h1>

			<form action={formAction} className="mt-6 space-y-4">
				<div>
					<label htmlFor="title" className="mb-1 block text-sm font-semibold">
						Title
					</label>
					<input
						id="title"
						name="title"
						defaultValue={state?.values.title}
						required
						className={inputClass}
					/>
				</div>

				<div>
					<label
						htmlFor="description"
						className="mb-1 block text-sm font-semibold"
					>
						Description
					</label>
					<textarea
						id="description"
						name="description"
						defaultValue={state?.values.description}
						required
						className={inputClass}
					/>
				</div>

				<div>
					<label
						htmlFor="location"
						className="mb-1 block text-sm font-semibold"
					>
						Location
					</label>
					<input
						id="location"
						name="location"
						defaultValue={state?.values.location}
						required
						className={inputClass}
					/>
				</div>

				<div className="flex flex-col gap-4 sm:flex-row">
					<div className="flex-1">
						<label
							htmlFor="startsAt"
							className="mb-1 block text-sm font-semibold"
						>
							Starts
						</label>
						<input
							id="startsAt"
							name="startsAt"
							defaultValue={state?.values.startsAt}
							type="datetime-local"
							required
							className={inputClass}
						/>
					</div>
					<div className="flex-1">
						<label
							htmlFor="endsAt"
							className="mb-1 block text-sm font-semibold"
						>
							Ends
						</label>
						<input
							id="endsAt"
							name="endsAt"
							defaultValue={state?.values.endsAt}
							type="datetime-local"
							required
							className={inputClass}
						/>
					</div>
				</div>

				<div>
					<label
						htmlFor="visibility"
						className="mb-1 block text-sm font-semibold"
					>
						Visibility
					</label>
					<select
						id="visibility"
						name="visibility"
						key={state?.values.visibility}
						defaultValue={state?.values.visibility}
						className={inputClass}
					>
						<option value="public">Public</option>
						<option value="private">Private</option>
					</select>
				</div>

				{/* Actividades */}
				<div>
					<p className="mb-2 text-sm font-semibold">Activities</p>

					{activities.length === 0 && (
						<p className="mb-2 text-sm text-gray-500">No activities yet.</p>
					)}

					{activities.map((a, index) => (
							<div key={index} className="mb-2 flex flex-col gap-2 sm:flex-row">							
							<input
								name="activityTitle"
								placeholder="e.g. Visit the castle"
								value={a.title}
								onChange={e => updateActivity(index, 'title', e.target.value)}
								required
								className={inputClass}
							/>
							<input
								name="activityStartsAt"
								type="datetime-local"
								value={a.startsAt}
								onChange={e =>
									updateActivity(index, 'startsAt', e.target.value)
								}
								required
								className={inputClass}
							/>
							<button
								type="button"
								onClick={() => removeActivity(index)}
								className="rounded-xl px-3 text-gray-500 hover:bg-gray-100"
								aria-label="Remove activity"
							>
								✕
							</button>
						</div>
					))}

					<button
						type="button"
						onClick={addActivity}
						className="rounded-xl border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-[#DFF5E6]"
					>
						+ Add activity
					</button>
				</div>

				{state?.error && <p className="text-sm text-red-600">{state.error}</p>}

				<button
					type="submit"
					className="w-full rounded-xl bg-primary py-3 font-semibold text-white hover:bg-secondary"
				>
					Create Plan
				</button>
			</form>
		</main>
	);
}
