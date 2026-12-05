
"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";

import { auth } from "@/auth/auth";
import { db } from "@/db";
import { participant, plan } from "@/db/schema";

export async function joinPlan(planId: string) {
    // Comprobar la sesión del usuario
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        throw new Error("You must be logged in to join a plan.");
    }

    // Comprobar que el plan existe
    const existingPlan = await db.query.plan.findFirst({
        where: eq(plan.id, planId),
        columns: {
            id: true,
            ownerId: true,
        },
    });

    if (!existingPlan) {
        throw new Error("Plan not found.");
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
            planId,
        })
        .onConflictDoNothing();

    revalidatePath("/manage");
}
