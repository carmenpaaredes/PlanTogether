import { z } from 'zod';

const activitySchema = z.object({
	title: z.string().trim().min(1, 'Every activity needs a title'),
	startsAt: z.coerce.date()
});

export const planSchema = z
	.object({
		title: z.string().trim().min(1, 'Title is required'),
		description: z.string().trim().min(1, 'Description is required'),
		location: z.string().trim().min(1, 'Location is required'),
		startsAt: z.coerce.date(),
		endsAt: z.coerce.date(),
		visibility: z.enum(['public', 'private']),
		activities: z.array(activitySchema)
	})
	.refine(data => data.endsAt > data.startsAt, {
		message: 'The end date must be after the start date',
		path: ['endsAt']
	})
	.superRefine((data, context) => {
		data.activities.forEach((activity, index) => {
			if (
				activity.startsAt < data.startsAt ||
				activity.startsAt > data.endsAt
			) {
				context.addIssue({
					code: 'custom',
					path: ['activities', index, 'startsAt'],
					message:
						'Activities must be between the start and the end of the plan'
				});
			}
		});
	});

export type PlanFormInput = z.input<typeof planSchema>;
export type PlanFormData = z.output<typeof planSchema>;
