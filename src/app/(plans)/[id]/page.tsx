import { asc, eq } from 'drizzle-orm';
import Link from 'next/link';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { auth } from '@/auth/auth';
import { db } from '@/db';
import { activity, plan as plans } from '@/db/schema';

export const instant = false;

const dateTimeFormatter = new Intl.DateTimeFormat('en', {
	dateStyle: 'medium',
	timeStyle: 'short'
});

export default async function PlanDetailPage({
	params
}: PageProps<'/plans/[id]'>) {
	const { id } = await params;
	const plan = await db.query.plan.findFirst({
		where: eq(plans.id, id),
		with: {
			owner: {
				columns: {
					id: true,
					name: true
				}
			},
			participants: {
				columns: {
					userId: true
				},
				with: {
					user: {
						columns: {
							id: true,
							name: true
						}
					}
				}
			}
		}
	});

	if (!plan) {
		notFound();
	}

	if (plan.visibility === 'private') {
		const session = await auth.api.getSession({
			headers: await headers()
		});
		const canView =
			session?.user.id === plan.ownerId ||
			plan.participants.some(
				participant => participant.userId === session?.user.id
			);

		if (!canView) {
			notFound();
		}
	}

	const activities = await db
		.select({
			id: activity.id,
			title: activity.title,
			startsAt: activity.startsAt
		})
		.from(activity)
		.where(eq(activity.planId, id))
		.orderBy(asc(activity.startsAt));

	const participants = [
		{ id: plan.owner.id, name: plan.owner.name, isOwner: true },
		...plan.participants
			.filter(participant => participant.userId !== plan.owner.id)
			.map(({ user }) => ({
				id: user.id,
				name: user.name,
				isOwner: false
			}))
	];

	return (
		<main className="min-h-screen bg-background px-4 py-8 text-text sm:px-6 lg:py-12">
			<div className="mx-auto max-w-4xl">
				<Link
					href="/plans"
					className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
				>
					<span aria-hidden="true">&larr;</span>
					Browse plans
				</Link>

				<article className="mt-6 overflow-hidden rounded-3xl border border-primary/10 bg-surface shadow-sm">
					<header className="border-b border-primary/10 px-6 py-8 sm:px-10">
						<div className="flex flex-wrap items-start justify-between gap-4">
							<div>
								<p className="mb-2 text-sm font-semibold uppercase tracking-wide text-secondary">
									Plan details
								</p>
								<h1 className="font-display text-3xl font-extrabold text-text sm:text-4xl">
									{plan.title}
								</h1>
							</div>
							<span
								className={`rounded-full px-3 py-1 text-sm font-semibold ${
									plan.visibility === 'public'
										? 'bg-secondary/15 text-primary'
										: 'bg-accent/20 text-text'
								}`}
							>
								{plan.visibility === 'public' ? 'Public' : 'Private'}
							</span>
						</div>
						<p className="mt-5 max-w-2xl whitespace-pre-wrap leading-relaxed text-text/75">
							{plan.description}
						</p>
					</header>

					<section aria-label="Plan information" className="px-6 py-7 sm:px-10">
						<dl className="grid gap-6 sm:grid-cols-2">
							<div>
								<dt className="text-sm font-semibold text-text/60">
									Date and time
								</dt>
								<dd className="mt-1 flex flex-col gap-1 font-medium">
									<time dateTime={plan.startsAt.toISOString()}>
										{dateTimeFormatter.format(plan.startsAt)}
									</time>
									<span className="text-sm font-normal text-text/60">to</span>
									<time dateTime={plan.endsAt.toISOString()}>
										{dateTimeFormatter.format(plan.endsAt)}
									</time>
								</dd>
							</div>
							<div>
								<dt className="text-sm font-semibold text-text/60">Location</dt>
								<dd className="mt-1 font-medium">{plan.location}</dd>
							</div>
						</dl>
					</section>

					<section className="border-t border-primary/10 px-6 py-7 sm:px-10">
						<div className="flex items-baseline gap-2">
							<h2 className="text-xl font-bold text-primary">Participants</h2>
							<span className="text-sm text-text/60">
								{participants.length}
							</span>
						</div>
						<ul className="mt-4 grid gap-3 sm:grid-cols-2">
							{participants.map(participant => (
								<li
									key={participant.id}
									className="flex items-center gap-3 rounded-2xl bg-background p-4"
								>
									<span
										aria-hidden="true"
										className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-bold text-white"
									>
										{participant.name.charAt(0).toUpperCase()}
									</span>
									<span className="font-medium">{participant.name}</span>
									{participant.isOwner && (
										<span className="ml-auto rounded-full bg-secondary/15 px-2.5 py-1 text-xs font-semibold text-primary">
											Owner
										</span>
									)}
								</li>
							))}
						</ul>
					</section>

					<section className="border-t border-primary/10 px-6 py-7 sm:px-10">
						<h2 className="text-xl font-bold text-primary">Activities</h2>
						{activities.length > 0 ? (
							<ol className="mt-4 space-y-3">
								{activities.map((activity, index) => (
									<li
										key={activity.id}
										className="flex items-center gap-4 rounded-2xl bg-background p-4"
									>
										<span
											aria-hidden="true"
											className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary/15 text-sm font-bold text-primary"
										>
											{index + 1}
										</span>
										<div className="min-w-0">
											<h3 className="font-semibold">{activity.title}</h3>
											<time
												className="mt-1 block text-sm text-text/60"
												dateTime={activity.startsAt.toISOString()}
											>
												{dateTimeFormatter.format(activity.startsAt)}
											</time>
										</div>
									</li>
								))}
							</ol>
						) : (
							<p className="mt-3 text-text/60">
								No activities have been added.
							</p>
						)}
					</section>
				</article>
			</div>
		</main>
	);
}
