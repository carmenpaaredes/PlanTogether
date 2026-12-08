import { and, asc, eq } from 'drizzle-orm';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { activity, participant, plan } from '@/db/schema';

import EditPlanForm from './edit-plan-form';

export const instant = false;

const EditPage = async ({ params }: PageProps<'/[id]/edit'>) => {
	const { id } = await params;
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		redirect('/login');
	}

	const existingPlan = await db.query.plan.findFirst({
		where: eq(plan.id, id),
		columns: {
			id: true,
			ownerId: true,
			title: true,
			description: true,
			location: true,
			startsAt: true,
			endsAt: true,
			visibility: true
		}
	});

	if (!existingPlan) {
		notFound();
	}

	// Owner and participants can edit the plan
	const isOwner = existingPlan.ownerId === session.user.id;

	if (!isOwner) {
		const membership = await db.query.participant.findFirst({
			where: and(
				eq(participant.userId, session.user.id),
				eq(participant.planId, id)
			),
			columns: { userId: true }
		});

		if (!membership) {
			notFound();
		}
	}

	const activities = await db
		.select({
			title: activity.title,
			startsAt: activity.startsAt
		})
		.from(activity)
		.where(eq(activity.planId, id))
		.orderBy(asc(activity.startsAt));

	return (
		<EditPlanForm
			plan={existingPlan}
			activities={activities}
			isOwner={isOwner}
		/>
	);};

export default EditPage;
