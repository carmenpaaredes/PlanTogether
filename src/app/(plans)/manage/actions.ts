'use server';

import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { and, eq } from 'drizzle-orm';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { participant, plan } from '@/db/schema';

export async function joinPlan(planId: string) {
	// Comprobar la sesión del usuario
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		throw new Error('You must be logged in to join a plan.');
	}

	// Comprobar que el plan existe
	const existingPlan = await db.query.plan.findFirst({
		where: eq(plan.id, planId),
		columns: {
			id: true,
			ownerId: true
		}
	});

	if (!existingPlan) {
		throw new Error('Plan not found.');
	}

	// No permitir que el propietario se una a su propio plan
	if (existingPlan.ownerId === session.user.id) {
		return;
	}

	// Guardar la participación del usuario real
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
	// Comprobar la sesión del usuario
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		throw new Error('You must be logged in to leave a plan.');
	}

	// Borrar la participación del usuario en ese plan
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
	// Comprobar la sesión del usuario
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		throw new Error('You must be logged in to delete a plan.');
	}

	// Borrar el plan solo si el usuario es el dueño
	await db
		.delete(plan)
		.where(and(eq(plan.id, planId), eq(plan.ownerId, session.user.id)));

	revalidatePath('/manage');
}

export async function joinWithCode(code: string) {
	// Comprobar la sesión del usuario
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		return 'You must be logged in to join a plan.';
	}

	// Buscar el plan que tiene ese código
	const foundPlan = await db.query.plan.findFirst({
		where: eq(plan.shareToken, code.trim().toUpperCase())
	});

	if (!foundPlan) {
		return 'No plan found with that code.';
	}

	if (foundPlan.ownerId === session.user.id) {
		return 'This is your own plan.';
	}

	// Unirse al plan
	await db
		.insert(participant)
		.values({ userId: session.user.id, planId: foundPlan.id })
		.onConflictDoNothing();

	revalidatePath('/manage');

	// null = todo ha ido bien
	return null;
}
