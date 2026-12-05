"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { participant } from "@/db/schema";
import { CURRENT_USER_ID } from "@/lib/mock-plans";

export async function joinPlan(formData: FormData) {
	const planId = formData.get("planId") as string;

	await db
		.insert(participant)
		.values({ userId: CURRENT_USER_ID, planId })
		.onConflictDoNothing();

	revalidatePath("/manage");
}