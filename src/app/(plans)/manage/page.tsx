export const instant = false;

import Link from 'next/link';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import DashboardTabs from '@/components/dashboard/DashboardTabs';
import Pagination from '@/components/dashboard/Pagination';
import PlanList from '@/components/dashboard/PlanList';
import { auth } from '@/auth/auth';
import {
	getTabCounts,
	getTabPage,
	parsePage,
	parseTab
} from '@/lib/dashboard-queries';

import type { Metadata } from 'next';

export const metadata: Metadata = {
	title: 'My Dashboard',
	description: 'Your plans, the plans you joined and plans you can join'
};

export default async function MyPlansPage({
	searchParams
}: {
	searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
	const session = await auth.api.getSession({
		headers: await headers()
	});

	if (!session) {
		redirect('/login');
	}

	const userId = session.user.id;
	const params = await searchParams;
	const tab = parseTab(params.tab);

	// Both queries run at the same time instead of one after the other:
	// the counts for the tab labels, e.g. "Joined Plans (3)",
	// and only the plans of the current tab and page
	const countsPromise = getTabCounts(userId);
	const [counts, result] = await Promise.all([
		countsPromise,
		getTabPage(userId, tab, parsePage(params.page), countsPromise)
	]);

	return (
		<main className="min-h-screen bg-background p-8 pb-28">
			<div className="mx-auto max-w-3xl">
				<h1 className="mt-8 text-3xl font-bold text-[#173C35]">My Dashboard</h1>

				<div className="mt-6">
					<DashboardTabs active={tab} counts={counts}>
						<PlanList
							key={`${tab}-${result.page}`}
							plans={result.plans}
							tab={tab}
						/>
						<Pagination
							tab={tab}
							page={result.page}
							totalPages={result.totalPages}
						/>
					</DashboardTabs>
				</div>
			</div>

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