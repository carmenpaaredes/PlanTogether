'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useFieldArray, useForm } from 'react-hook-form';

import {
	planSchema,
	type PlanFormData,
	type PlanFormInput
} from '@/lib/plan-schema';
import { updatePlan } from './actions';

const inputClass =
	'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-secondary';

type EditPlanFormProps = {
	plan: {
		id: string;
		title: string;
		description: string;
		location: string;
		startsAt: Date;
		endsAt: Date;
		visibility: 'public' | 'private';
	};
	activities: { title: string; startsAt: Date }[];
	isOwner: boolean;
};

const toDateTimeInputValue = (date: Date) =>
	new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
		.toISOString()
		.slice(0, 16);

const EditPlanForm = ({ plan, activities, isOwner }: EditPlanFormProps) => {
	const form = useForm<PlanFormInput, unknown, PlanFormData>({
		resolver: zodResolver(planSchema),
		defaultValues: {
			title: plan.title,
			description: plan.description,
			location: plan.location,
			startsAt: toDateTimeInputValue(plan.startsAt),
			endsAt: toDateTimeInputValue(plan.endsAt),
			visibility: plan.visibility,
			activities: activities.map(activity => ({
				title: activity.title,
				startsAt: toDateTimeInputValue(activity.startsAt)
			}))
		}
	});

	const activityFields = useFieldArray({
		control: form.control,
		name: 'activities'
	});

	const onSubmit = async (values: PlanFormData) => {
		const result = await updatePlan(plan.id, values);

		if (result?.error) {
			form.setError('root.server', { message: result.error });
		}
	};

	return (
		<main className="min-h-screen bg-background p-8">
			<h1 className="mt-8 text-3xl font-bold text-text">Edit Plan</h1>

			<form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
				<div>
					<label htmlFor="title" className="mb-1 block text-sm font-semibold">
						Title
					</label>
					<input
						id="title"
						{...form.register('title')}
						className={inputClass}
						aria-invalid={Boolean(form.formState.errors.title)}
					/>
					{form.formState.errors.title && (
						<p className="mt-1 text-sm text-red-600">
							{form.formState.errors.title.message}
						</p>
					)}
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
						{...form.register('description')}
						className={inputClass}
						aria-invalid={Boolean(form.formState.errors.description)}
					/>
					{form.formState.errors.description && (
						<p className="mt-1 text-sm text-red-600">
							{form.formState.errors.description.message}
						</p>
					)}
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
						{...form.register('location')}
						className={inputClass}
						aria-invalid={Boolean(form.formState.errors.location)}
					/>
					{form.formState.errors.location && (
						<p className="mt-1 text-sm text-red-600">
							{form.formState.errors.location.message}
						</p>
					)}
				</div>

				<div className="flex gap-4">
					<div className="flex-1">
						<label
							htmlFor="startsAt"
							className="mb-1 block text-sm font-semibold"
						>
							Starts
						</label>
						<input
							id="startsAt"
							type="datetime-local"
							{...form.register('startsAt')}
							className={inputClass}
							aria-invalid={Boolean(form.formState.errors.startsAt)}
						/>
						{form.formState.errors.startsAt && (
							<p className="mt-1 text-sm text-red-600">
								{form.formState.errors.startsAt.message}
							</p>
						)}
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
							type="datetime-local"
							{...form.register('endsAt')}
							className={inputClass}
							aria-invalid={Boolean(form.formState.errors.endsAt)}
						/>
						{form.formState.errors.endsAt && (
							<p className="mt-1 text-sm text-red-600">
								{form.formState.errors.endsAt.message}
							</p>
						)}
					</div>
				</div>

				<div>
					<label
						htmlFor="visibility"
						className="mb-1 block text-sm font-semibold"
					>
						Visibility
					</label>
					{isOwner ? (
						<select
							id="visibility"
							{...form.register('visibility')}
							className={inputClass}
						>
							<option value="public">Public</option>
							<option value="private">Private</option>
						</select>
					) : (
						<p id="visibility" className="text-sm text-gray-500">
							{plan.visibility === 'public' ? 'Public' : 'Private'} (only the
							owner can change this)
						</p>
					)}
				</div>

				<div>
					<p className="mb-2 text-sm font-semibold">Activities</p>

					{activityFields.fields.map((field, index) => (
						<div key={field.id} className="mb-2 flex gap-2">
							<div className="flex-1">
								<input
									aria-label={`Activity ${index + 1} title`}
									placeholder="e.g. Visit the castle"
									{...form.register(`activities.${index}.title` as const)}
									className={inputClass}
									aria-invalid={Boolean(
										form.formState.errors.activities?.[index]?.title
									)}
								/>
								{form.formState.errors.activities?.[index]?.title && (
									<p className="mt-1 text-sm text-red-600">
										{form.formState.errors.activities[index]?.title?.message}
									</p>
								)}
							</div>
							<div className="flex-1">
								<input
									aria-label={`Activity ${index + 1} start time`}
									type="datetime-local"
									{...form.register(`activities.${index}.startsAt` as const)}
									className={inputClass}
									aria-invalid={Boolean(
										form.formState.errors.activities?.[index]?.startsAt
									)}
								/>
								{form.formState.errors.activities?.[index]?.startsAt && (
									<p className="mt-1 text-sm text-red-600">
										{form.formState.errors.activities[index]?.startsAt?.message}
									</p>
								)}
							</div>
							<button
								type="button"
								onClick={() => activityFields.remove(index)}
								className="rounded-xl px-3 text-gray-500 hover:bg-gray-100"
								aria-label={`Remove activity ${index + 1}`}
							>
								✕
							</button>
						</div>
					))}

					<button
						type="button"
						onClick={() => activityFields.append({ title: '', startsAt: '' })}
						className="rounded-xl border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-[#DFF5E6]"
					>
						+ Add activity
					</button>
				</div>

				{form.formState.errors.root?.server && (
					<p role="alert" className="text-sm text-red-600">
						{form.formState.errors.root.server.message}
					</p>
				)}

				<div className="flex gap-3">
					<button
						type="submit"
						disabled={form.formState.isSubmitting}
						className="flex-1 rounded-xl bg-primary py-3 font-semibold text-white hover:bg-secondary disabled:opacity-50"
					>
						{form.formState.isSubmitting ? 'Saving...' : 'Save changes'}
					</button>
					<Link
						href={`/${plan.id}`}
						className="rounded-xl border border-primary px-5 py-3 font-semibold text-primary hover:bg-[#DFF5E6]"
					>
						Cancel
					</Link>
				</div>
			</form>
		</main>
	);
};

export default EditPlanForm;
