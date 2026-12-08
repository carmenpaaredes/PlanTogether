'use server';

import { randomUUID } from 'node:crypto';
import { and, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { activity, participant, plan } from '@/db/schema';
import { planSchema, type PlanFormData } from '@/lib/plan-schema';

type UpdatePlanResult = { error: string } | void;

export const updatePlan = async (
	planId: string,
	input: PlanFormData
): Promise<UpdatePlanResult> => {
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		redirect('/login');
	}

		const existingPlan = await db.query.plan.findFirst({
		where: eq(plan.id, planId),
		columns: {
			id: true,
			ownerId: true,
			shareToken: true,
			visibility: true
		}
	});

	if (!existingPlan) {
		throw new Error('Plan not found.');
	}

	// Owner and participants can edit the plan
	const isOwner = existingPlan.ownerId === session.user.id;

	if (!isOwner) {
		const membership = await db.query.participant.findFirst({
			where: and(
				eq(participant.userId, session.user.id),
				eq(participant.planId, planId)
			),
			columns: { userId: true }
		});

		if (!membership) {
			throw new Error('You are not allowed to edit this plan.');
		}
	}

	// Only the owner can change the visibility (public / private)
	const result = planSchema.safeParse(
		isOwner ? input : { ...input, visibility: existingPlan.visibility }
	);

	if (!result.success) {
		return { error: result.error.issues[0].message };
	}

	const { activities: validActivities, ...planData } = result.data;
	const shareToken =
		planData.visibility === 'private'
			? (existingPlan.shareToken ?? randomUUID().slice(0, 8).toUpperCase())
			: null;

	await db.transaction(async tx => {
		await tx
			.update(plan)
			.set({ ...planData, shareToken })
			.where(eq(plan.id, planId));
		await tx.delete(activity).where(eq(activity.planId, planId));

		if (validActivities.length > 0) {
			await tx.insert(activity).values(
				validActivities.map(activity => ({
					id: randomUUID(),
					planId,
					title: activity.title,
					startsAt: activity.startsAt
				}))
			);
		}
	});

	revalidatePath('/manage');
	revalidatePath(`/${planId}`);
	redirect(`/${planId}`);
};
