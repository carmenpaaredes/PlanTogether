'use server';

import { randomUUID } from 'node:crypto';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { activity, participant, plan } from '@/db/schema';

// Reglas de una actividad
const activitySchema = z.object({
	title: z.string().trim().min(1, 'Every activity needs a title'),
	startsAt: z.coerce.date()
});

// Reglas que tiene que cumplir un plan
const planSchema = z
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
		message: 'The end date must be after the start date'
	})
	.refine(
		data =>
			data.activities.every(
				a => a.startsAt >= data.startsAt && a.startsAt <= data.endsAt
			),
		{ message: 'Activities must be between the start and the end of the plan' }
	);

// Lo que devuelve la action si algo va mal:
// el mensaje de error y lo que había escrito el usuario
type FormState = {
	error: string;
	values: Record<string, string>;
} | null;

export async function createPlan(prevState: FormState, formData: FormData) {
	// Comprobamos quién ha iniciado sesión
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		redirect('/login');
	}

	const userId = session.user.id;

	// Los datos del plan
	const values = Object.fromEntries(formData) as Record<string, string>;

	// Las actividades: puede haber varias con el mismo nombre de campo,
	// así que usamos getAll para tener todas en una lista
	const activityTitles = formData.getAll('activityTitle') as string[];
	const activityTimes = formData.getAll('activityStartsAt') as string[];
	const activities = activityTitles.map((title, i) => ({
		title,
		startsAt: activityTimes[i]
	}));

	// Comprobamos que todo cumple las reglas
	const result = planSchema.safeParse({ ...values, activities });

	if (!result.success) {
		return { error: result.error.issues[0].message, values };
	}

	const { activities: validActivities, ...planData } = result.data;

	// Un id nuevo y único para el plan
	const id = randomUUID();

	// Si el plan es privado, le damos un código para que otros puedan unirse
	const shareToken =
		planData.visibility === 'private'
			? randomUUID().slice(0, 8).toUpperCase()
			: null;

	// Guardamos el plan con los datos ya comprobados
	await db.insert(plan).values({
		id,
		...planData,
		ownerId: userId,
		shareToken
	});

	// El creador también es participante del plan
	await db.insert(participant).values({ userId, planId: id });

	// Guardamos las actividades (si hay alguna)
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

	// Volvemos al dashboard
	redirect('/manage');
}
