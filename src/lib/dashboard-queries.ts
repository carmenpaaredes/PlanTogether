import 'server-only';

import { and, asc, eq, exists, ne, notExists, sql } from 'drizzle-orm';

import { db } from '@/db';
import { participant, plan } from '@/db/schema';
import type { Plan } from '@/lib/mock-plans';

export const PAGE_SIZE = 4;

export const TABS = ['my', 'joined', 'join'] as const;
export type Tab = (typeof TABS)[number];

export function parseTab(value: string | string[] | undefined): Tab {
	return TABS.includes(value as Tab) ? (value as Tab) : 'my';
}

export function parsePage(value: string | string[] | undefined): number {
	const n = Number(Array.isArray(value) ? value[0] : value);
	return Number.isInteger(n) && n > 0 ? n : 1;
}

function tabCondition(tab: Tab, userId: string) {
	const isParticipant = db
		.select({ one: sql`1` })
		.from(participant)
		.where(
			and(eq(participant.planId, plan.id), eq(participant.userId, userId))
		);

	switch (tab) {
		case 'my':
			return eq(plan.ownerId, userId);
		case 'joined':
			return and(ne(plan.ownerId, userId), exists(isParticipant));
		case 'join':
			return and(
				eq(plan.visibility, 'public'),
				ne(plan.ownerId, userId),
				notExists(isParticipant)
			);
	}
}

export async function getTabCounts(
	userId: string
): Promise<Record<Tab, number>> {
	const [my, joined, join] = await Promise.all(
		TABS.map(tab => db.$count(plan, tabCondition(tab, userId)))
	);
	return { my, joined, join };
}

export async function getTabPage(
	userId: string,
	tab: Tab,
	requestedPage: number,
	countsPromise: Promise<Record<Tab, number>>
) {

	const fetchPage = (page: number) =>
		db
			.select({
				id: plan.id,
				title: plan.title,
				startsAt: plan.startsAt,
				location: plan.location,
				visibility: plan.visibility,
				ownerId: plan.ownerId,
				shareToken: plan.shareToken,
				participantIds: sql<string>`(
					select coalesce(json_group_array(${participant.userId}), '[]')
					from ${participant}
					where ${participant.planId} = ${plan.id}
				)`
			})
			.from(plan)
			.where(tabCondition(tab, userId))
			.orderBy(asc(plan.startsAt), asc(plan.id))
			.limit(PAGE_SIZE)
			.offset((page - 1) * PAGE_SIZE);

	const [firstTry, counts] = await Promise.all([
		fetchPage(requestedPage),
		countsPromise
	]);

	const totalPages = Math.max(1, Math.ceil(counts[tab] / PAGE_SIZE));
	const page = Math.min(requestedPage, totalPages);
	const rows = page === requestedPage ? firstTry : await fetchPage(page);

	const plans: Plan[] = rows.map(p => ({
		...p,
		participantIds: JSON.parse(p.participantIds) as string[],
		// Only the owner can see the share token
		shareToken: p.ownerId === userId ? p.shareToken : null
	}));

	return { plans, page, totalPages };
}