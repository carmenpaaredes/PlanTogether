'use server';

import { randomUUID } from 'node:crypto';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { activity, participant, plan } from '@/db/schema';
import { planSchema } from '@/lib/plan-schema';

// The return value of the action if something goes wrong:
// the error message and what the user had written
type FormState = {
	error: string;
	values: Record<string, string>;
} | null;

export async function createPlan(prevState: FormState, formData: FormData) {
	// Check session
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		redirect('/login');
	}

	const userId = session.user.id;

	// The plan data
	const values = Object.fromEntries(formData) as Record<string, string>;

	// The activities: there might be multiple with the same field name,
	// so we use getAll to get all of them in a list
	const activityTitles = formData.getAll('activityTitle') as string[];
	const activityTimes = formData.getAll('activityStartsAt') as string[];
	const activities = activityTitles.map((title, i) => ({
		title,
		startsAt: activityTimes[i]
	}));

	// Check that everything follows the rules
	const result = planSchema.safeParse({ ...values, activities });

	if (!result.success) {
		return { error: result.error.issues[0].message, values };
	}

	const { activities: validActivities, ...planData } = result.data;

	// New id for the plan
	const id = randomUUID();

	// If the plan is private, we give it a code so that others can join
	const shareToken =
		planData.visibility === 'private'
			? randomUUID().slice(0, 8).toUpperCase()
			: null;

	// save the plan
	await db.insert(plan).values({
		id,
		...planData,
		ownerId: userId,
		shareToken
	});

	// owner is automatically a participant
	await db.insert(participant).values({ userId, planId: id });

	// save activities
	if (validActivities.length > 0) {
		await db.insert(activity).values(
			validActivities.map(a => ({
				id: randomUUID(),
				planId: id,
				title: a.title,
				startsAt: a.startsAt
			}))
		);
	}

	// return to dashboard
	redirect('/manage');
}
