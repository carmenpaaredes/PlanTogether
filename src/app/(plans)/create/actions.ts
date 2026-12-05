"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { participant, plan } from "@/db/schema";
import { CURRENT_USER_ID } from "@/lib/mock-plans";

export async function createPlan(formData: FormData) {
	// Un id nuevo y único para el plan
	const id = randomUUID();

	// Guardamos el plan
	await db.insert(plan).values({
		id,
		title: formData.get("title") as string,
		description: formData.get("description") as string,
		startsAt: new Date(formData.get("startsAt") as string),
		endsAt: new Date(formData.get("endsAt") as string),
		location: formData.get("location") as string,
		visibility: formData.get("visibility") as "public" | "private",
		ownerId: CURRENT_USER_ID,
	});

	// El creador también es participante del plan
	await db.insert(participant).values({ userId: CURRENT_USER_ID, planId: id });

	// Volvemos al dashboard
	redirect("/manage");
}