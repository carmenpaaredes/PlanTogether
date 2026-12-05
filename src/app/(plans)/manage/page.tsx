import Link from "next/link";
import Logo from "@/components/ui/Logo";
import Dashboard from "@/components/dashboard/Dashboard";
import { db } from "@/db";
import {CURRENT_USER_ID} from "@/lib/mock-plans";

export default async function MyPlansPage(){
	const dbPlans = await db.query.plan.findMany({
		with: { participants: true },
	});

	const plans = dbPlans.map((p) => ({
		...p,
		participantIds: p.participants.map((x) => x.userId),
	}));


	return (
	<main className="min-h-screen bg-background p-8 pb-28">
		<Logo />
		<h1 className="mt-8 text-3xl font-bold text-[#173C35]">My Dashboard</h1>
		<Dashboard plans={plans} currentUserId={CURRENT_USER_ID} />

	
	{/* boton para crear plan */}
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