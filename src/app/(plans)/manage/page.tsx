export const instant = false;

import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import Dashboard from '@/components/dashboard/Dashboard';
import { auth } from '@/auth/auth';
import { db } from '@/db';

export default async function MyPlansPage() {
	// check session
	const session = await auth.api.getSession({
		headers: await headers()
	});

	// login if not logged in
	if (!session) {
		redirect('/login');
	}

	// set current user id
	const currentUserId = session.user.id;

	// ask the database for all plans
	const dbPlans = await db.query.plan.findMany({
		with: { participants: true }
	});

	// prepare the plans to be displayed in the dashboard
	const plans = dbPlans.map(p => ({
		// copy all the plan data
		...p,
		// get the ids of all participants
		participantIds: p.participants.map(x => x.userId),
		// only the owner can see the share token
		shareToken: p.ownerId === currentUserId ? p.shareToken : null
	}));

	return (
		<main className="min-h-screen bg-background p-8 pb-28">
			<h1 className="mt-8 text-3xl font-bold text-[#173C35]">My Dashboard</h1>

			<Dashboard plans={plans} currentUserId={currentUserId} />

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
