'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { and, eq } from 'drizzle-orm';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { participant, plan } from '@/db/schema';

// What every action returns, so the UI can show a toast with the result
export type ActionResult =
	| { ok: true; message: string }
	| { ok: false; message: string };

async function getUserId() {
	const session = await auth.api.getSession({
		headers: await headers()
	});
	return session?.user.id ?? null;
}

export async function joinPlan(planId: string): Promise<ActionResult> {
	const userId = await getUserId();
	if (!userId) {
		return { ok: false, message: 'You must be logged in to join a plan.' };
	}

	const existingPlan = await db.query.plan.findFirst({
		where: eq(plan.id, planId),
		columns: { id: true, title: true, ownerId: true, visibility: true }
	});

	if (!existingPlan) {
		return { ok: false, message: 'This plan no longer exists.' };
	}

	// Private plans can only be joined using an invitation code
	if (existingPlan.visibility === 'private') {
		return {
			ok: false,
			message: 'Private plans can only be joined using an invitation code.'
		};
	}

	if (existingPlan.ownerId === userId) {
		return { ok: false, message: 'This is your own plan.' };
	}

	await db.insert(participant).values({ userId, planId }).onConflictDoNothing();

	revalidatePath('/manage');
	return { ok: true, message: `You joined "${existingPlan.title}".` };
}

export async function leavePlan(planId: string): Promise<ActionResult> {
	const userId = await getUserId();
	if (!userId) {
		return { ok: false, message: 'You must be logged in to leave a plan.' };
	}

	const existingPlan = await db.query.plan.findFirst({
		where: eq(plan.id, planId),
		columns: { title: true, ownerId: true }
	});

	if (!existingPlan) {
		return { ok: false, message: 'This plan no longer exists.' };
	}

	// The owner would lose access to their own plan
	if (existingPlan.ownerId === userId) {
		return {
			ok: false,
			message: 'You can’t leave your own plan. Delete it instead.'
		};
	}

	await db
		.delete(participant)
		.where(and(eq(participant.userId, userId), eq(participant.planId, planId)));

	revalidatePath('/manage');
	return { ok: true, message: `You left "${existingPlan.title}".` };
}

export async function deletePlan(planId: string): Promise<ActionResult> {
	const userId = await getUserId();
	if (!userId) {
		return { ok: false, message: 'You must be logged in to delete a plan.' };
	}

	// Only the owner can delete the plan
	const deleted = await db
		.delete(plan)
		.where(and(eq(plan.id, planId), eq(plan.ownerId, userId)))
		.returning({ title: plan.title });

	if (deleted.length === 0) {
		return { ok: false, message: 'You can only delete your own plans.' };
	}

	revalidatePath('/manage');
	return { ok: true, message: `"${deleted[0].title}" was deleted.` };
}

export async function joinWithCode(code: string): Promise<ActionResult> {
	const userId = await getUserId();
	if (!userId) {
		return { ok: false, message: 'You must be logged in to join a plan.' };
	}

	const cleanCode = code.trim().toUpperCase();
	if (!cleanCode) {
		return { ok: false, message: 'Enter the code a friend shared with you.' };
	}

	const foundPlan = await db.query.plan.findFirst({
		where: eq(plan.shareToken, cleanCode)
	});

	if (!foundPlan) {
		return { ok: false, message: 'No plan found with that code.' };
	}

	if (foundPlan.ownerId === userId) {
		return { ok: false, message: 'This is your own plan.' };
	}

	await db
		.insert(participant)
		.values({ userId, planId: foundPlan.id })
		.onConflictDoNothing();

	revalidatePath('/manage');
	return { ok: true, message: `You joined "${foundPlan.title}".` };
}