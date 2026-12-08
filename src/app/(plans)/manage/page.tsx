
export const instant = false;

import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { or, eq, inArray } from 'drizzle-orm';

import Dashboard from '@/components/dashboard/Dashboard';
import { auth } from '@/auth/auth';
import { db } from '@/db';
import { plan, participant } from '@/db/schema';

import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'My Dashboard',
	description: 'Your plans, the plans you joined and plans you can join'
};

export default async function MyPlansPage() {
    // Check session
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        redirect('/login');
    }

    const currentUserId = session.user.id;

    // Get the IDs of plans the user participates in
    const userParticipations = await db
        .select({ planId: participant.planId })
        .from(participant)
        .where(eq(participant.userId, currentUserId));

    const joinedPlanIds = userParticipations.map(p => p.planId);

    // Only fetch public plans, owned plans and plans the user joined
    const dbPlans = await db.query.plan.findMany({
        where: or(
            eq(plan.visibility, 'public'),
            eq(plan.ownerId, currentUserId),
            ...(joinedPlanIds.length > 0
                ? [inArray(plan.id, joinedPlanIds)]
                : [])
        ),
        with: {
            participants: true
        }
    });

    const plans = dbPlans.map(p => ({
        ...p,
        participantIds: p.participants.map(x => x.userId),
        // Only the owner can see the share token
        shareToken: p.ownerId === currentUserId ? p.shareToken : null
    }));

    return (
        <main className="min-h-screen bg-background p-8 pb-28">
            <h1 className="mt-8 text-3xl font-bold text-[#173C35]">
                My Dashboard
            </h1>

            <Dashboard
                plans={plans}
                currentUserId={currentUserId}
            />

            <div className="fixed bottom-6 left-0 right-0 flex justify-center">
                <Link
                    href="/create"
                    className="rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-lg hover:bg-secondary"
                >
                    + Create Plan
                </Link>
            </div>
        </main>
    );
}
