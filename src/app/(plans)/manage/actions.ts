'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { and, eq } from 'drizzle-orm';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { participant, plan } from '@/db/schema';

export async function joinPlan(planId: string) {
	// Check session
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		throw new Error('You must be logged in to join a plan.');
	}

	// Check the plan exists
	const existingPlan = await db.query.plan.findFirst({
		where: eq(plan.id, planId),
		columns: {
			id: true,
			ownerId: true,
			visibility: true
		}
	});
	if (!existingPlan) {
    throw new Error('Plan not found.');
}
	// Private plans can only be joined using an invitation code
if (existingPlan.visibility === 'private') {
    throw new Error('Private plans can only be joined using an invitation code.');
}

	// Owner can't join their own plan
	if (existingPlan.ownerId === session.user.id) {
		return;
	}

	// Add user as participant
	await db
		.insert(participant)
		.values({
			userId: session.user.id,
			planId
		})
		.onConflictDoNothing();

	revalidatePath('/manage');
}

export async function leavePlan(planId: string) {
	// Check session
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		throw new Error('You must be logged in to leave a plan.');
	}

	// Remove user from the plan
	await db
		.delete(participant)
		.where(
			and(
				eq(participant.userId, session.user.id),
				eq(participant.planId, planId)
			)
		);

	revalidatePath('/manage');
}

export async function deletePlan(planId: string) {
	// Check session
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		throw new Error('You must be logged in to delete a plan.');
	}

	// Owner can delete plan
	await db
		.delete(plan)
		.where(and(eq(plan.id, planId), eq(plan.ownerId, session.user.id)));

	revalidatePath('/manage');
}

export async function joinWithCode(code: string) {
	// Check session
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		return 'You must be logged in to join a plan.';
	}

	// Find the plan with that code
	const foundPlan = await db.query.plan.findFirst({
		where: eq(plan.shareToken, code.trim().toUpperCase())
	});

	if (!foundPlan) {
		return 'No plan found with that code.';
	}

	if (foundPlan.ownerId === session.user.id) {
		return 'This is your own plan.';
	}

	// Join the plan
	await db
		.insert(participant)
		.values({ userId: session.user.id, planId: foundPlan.id })
		.onConflictDoNothing();

	revalidatePath('/manage');

	// null = success
	return null;
}
