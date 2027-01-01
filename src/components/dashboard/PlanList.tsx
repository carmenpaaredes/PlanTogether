'use client';

import { useOptimistic, useState, useTransition } from 'react';
import Link from 'next/link';

import {
	deletePlan,
	joinPlan,
	leavePlan,
	type ActionResult
} from '@/app/(plans)/manage/actions';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { useToast } from '@/components/ui/Toast';
import type { Plan } from '@/lib/mock-plans';
import PlanCard from './PlanCard';

type Tab = 'my' | 'joined' | 'join';

const EMPTY: Record<
	Tab,
	{ text: string; cta?: { href: string; label: string } }
> = {
	my: {
		text: "You haven't created any plans yet.",
		cta: { href: '/create', label: 'Create your first plan' }
	},
	joined: {
		text: "You haven't joined any plans yet.",
		cta: { href: '/manage?tab=join', label: 'Browse plans to join' }
	},
	join: { text: 'There are no public plans to join right now.' }
};

export default function PlanList({ plans, tab }: { plans: Plan[]; tab: Tab }) {
	const toast = useToast();
	const [, startTransition] = useTransition();
	const [toDelete, setToDelete] = useState<Plan | null>(null);

	// Cards disappear right away when you join/leave/delete;
	// if the server says no, React puts them back automatically.
	const [visiblePlans, removePlan] = useOptimistic(plans, (state, id: string) =>
		state.filter(p => p.id !== id)
	);

	function run(planId: string, action: (id: string) => Promise<ActionResult>) {
		startTransition(async () => {
			removePlan(planId);
			try {
				const result = await action(planId);
				toast(result.ok ? 'success' : 'error', result.message);
			} catch {
				toast(
					'error',
					'Something went wrong. Check your connection and try again.'
				);
			}
		});
	}

	if (visiblePlans.length === 0) {
		const empty = EMPTY[tab];
		return (
			<div className="mt-6 rounded-2xl border border-dashed border-gray-200 bg-white p-8 text-center">
				<p className="text-gray-500">{empty.text}</p>
				{empty.cta && (
					<Link
						href={empty.cta.href}
						className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
					>
						{empty.cta.label} →
					</Link>
				)}
			</div>
		);
	}

	const others = toDelete ? toDelete.participantIds.length - 1 : 0;

	return (
		<>
			<ul className="mt-4">
				{visiblePlans.map(plan => (
					<li
						key={plan.id}
						className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
					>
						<div className="flex-1">
							<PlanCard plan={plan} />
						</div>

						<div className="flex gap-2">
							{(tab === 'my' || tab === 'joined') && (
								<Link
									href={`/${plan.id}/edit`}
									className="rounded-xl border border-primary px-4 py-1 text-sm text-primary hover:bg-[#DFF5E6]"
								>
									Edit
								</Link>
							)}

							{tab === 'join' && (
								<button
									type="button"
									onClick={() => run(plan.id, joinPlan)}
									className="rounded-xl bg-primary px-4 py-1 text-sm text-white hover:bg-secondary"
								>
									Join
								</button>
							)}

							{tab === 'my' && (
								<button
									type="button"
									onClick={() => setToDelete(plan)}
									className="rounded-xl border border-red-300 px-4 py-1 text-sm text-red-600 hover:bg-red-50"
								>
									Delete
								</button>
							)}

							{tab === 'joined' && (
								<button
									type="button"
									onClick={() => run(plan.id, leavePlan)}
									className="rounded-xl border border-red-300 px-4 py-1 text-sm text-red-600 hover:bg-red-50"
								>
									Leave
								</button>
							)}
						</div>
					</li>
				))}
			</ul>

			<ConfirmDialog
				open={toDelete !== null}
				title={`Delete "${toDelete?.title ?? ''}"?`}
				message={
					others > 0
						? `This plan has ${others} other participant(s). Deleting it will remove it for everyone.`
						: 'This plan and its activities will be deleted.'
				}
				confirmLabel="Delete plan"
				onCancel={() => setToDelete(null)}
				onConfirm={() => {
					if (toDelete) run(toDelete.id, deletePlan);
					setToDelete(null);
				}}
			/>
		</>
	);
}