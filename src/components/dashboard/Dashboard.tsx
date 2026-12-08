'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Plan } from '@/lib/mock-plans';
import PlanCard from './PlanCard';
import {
	deletePlan,
	joinPlan,
	joinWithCode,
	leavePlan
} from '@/app/(plans)/manage/actions';

interface DashboardProps {
	plans: Plan[];
	currentUserId: string;
}

export default function Dashboard({ plans, currentUserId }: DashboardProps) {
	const [activeTab, setActiveTab] = useState('my');
	const [isJoining, setIsJoining] = useState<string | null>(null);
	const router = useRouter();

	// "Join with a code" form
	const [code, setCode] = useState('');
	const [codeError, setCodeError] = useState<string | null>(null);

	// Plans created by the current user
	const myPlans = plans.filter(plan => plan.ownerId === currentUserId);

	// Plans joined by the current user
	const joinedPlans = plans.filter(
		plan =>
			plan.ownerId !== currentUserId &&
			plan.participantIds.includes(currentUserId)
	);

	// Plans the user can still join
	const plansToJoin = plans.filter(
		plan =>
			plan.visibility === 'public' &&
			plan.ownerId !== currentUserId &&
			!plan.participantIds.includes(currentUserId)
	);

	let visiblePlans = myPlans;

	if (activeTab === 'joined') {
		visiblePlans = joinedPlans;
	}

	if (activeTab === 'join') {
		visiblePlans = plansToJoin;
	}

	// Join a plan and save the participation in the database
	async function handleJoinPlan(planId: string) {
		try {
			setIsJoining(planId);
			await joinPlan(planId);
			router.refresh();
		} catch (error) {
			console.error('Error joining plan:', error);
			alert('Could not join this plan. Please try again.');
		} finally {
			setIsJoining(null);
		}
	}

	// Leave a plan and remove the participation from the database
	async function handleLeavePlan(planId: string) {
		try {
			setIsJoining(planId);

			await leavePlan(planId);

			router.refresh();
		} catch (error) {
			console.error('Error leaving plan:', error);
			alert('Could not leave this plan. Please try again.');
		} finally {
			setIsJoining(null);
		}
	}

	// Delete a plan created by the current user
	async function handleDeletePlan(plan: Plan) {
		// Participants apart from the owner
		const others = plan.participantIds.length - 1;

		const message =
			others > 0
				? `This plan has ${others} other participant(s). Deleting it will remove it for everyone. Are you sure?`
				: 'Are you sure you want to delete this plan?';

		if (!confirm(message)) {
			return;
		}

		try {
			setIsJoining(plan.id);

			await deletePlan(plan.id);

			router.refresh();
		} catch (error) {
			console.error('Error deleting plan:', error);
			alert('Could not delete this plan. Please try again.');
		} finally {
			setIsJoining(null);
		}
	}

	// Join a private plan with its code
	async function handleJoinWithCode(event: React.FormEvent) {
		event.preventDefault();

		const error = await joinWithCode(code);

		if (error) {
			setCodeError(error);
		} else {
			setCode('');
			setCodeError(null);
			setActiveTab('joined');
			router.refresh();
		}
	}

	return (
		<div className="mt-6">
			<div className="flex gap-4 border-b border-gray-200">
				<button
					onClick={() => setActiveTab('my')}
					className={
						'flex-1 pb-2 text-center ' +
						(activeTab === 'my'
							? 'border-b-2 border-[#18584A] font-semibold'
							: 'text-gray-500')
					}
				>
					My Plans ({myPlans.length})
				</button>

				<button
					onClick={() => setActiveTab('joined')}
					className={
						'flex-1 pb-2 text-center ' +
						(activeTab === 'joined'
							? 'border-b-2 border-[#18584A] font-semibold'
							: 'text-gray-500')
					}
				>
					Joined Plans ({joinedPlans.length})
				</button>

				<button
					onClick={() => setActiveTab('join')}
					className={
						'flex-1 pb-2 text-center ' +
						(activeTab === 'join'
							? 'border-b-2 border-[#18584A] font-semibold'
							: 'text-gray-500')
					}
				>
					Plans to Join ({plansToJoin.length})
				</button>
			</div>
			{activeTab === 'join' && (
				<form onSubmit={handleJoinWithCode} className="mt-4">
					<label
						htmlFor="join-code"
						className="mb-1 block text-sm font-semibold"
					>
						Join a private plan with a code
					</label>
					<div className="flex gap-2">
						<input
							id="join-code"
							value={code}
							onChange={e => setCode(e.target.value)}
							placeholder="e.g. A8F3C2D1"
							required
							className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-2 uppercase outline-none focus:border-[#4CAF7A]"
						/>
						<button
							type="submit"
							className="rounded-xl bg-[#18584A] px-4 py-2 text-sm text-white hover:bg-[#4CAF7A]"
						>
							Join
						</button>
					</div>
					{codeError && (
						<p className="mt-2 text-sm text-red-600">{codeError}</p>
					)}
				</form>
			)}

			{visiblePlans.length === 0 && (
				<p className="mt-6 text-center text-gray-500">No plans found.</p>
			)}

			{visiblePlans.map(plan => (
				<div key={plan.id} className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
					<div className="flex-1">
						<PlanCard plan={plan} />
					</div>

					{(activeTab === 'my' || activeTab === 'joined') && (
						<Link
							href={`/${plan.id}/edit`}
							className="mr-2 rounded-xl border border-primary px-4 py-1 text-sm text-primary hover:bg-[#DFF5E6]"
						>
							Edit
						</Link>
					)}

					{activeTab === 'join' && (
						<button
							onClick={() => handleJoinPlan(plan.id)}
							disabled={isJoining === plan.id}
							className="rounded-xl bg-[#18584A] px-4 py-1 text-sm text-white hover:bg-[#4CAF7A] disabled:opacity-50"
						>
							{isJoining === plan.id ? 'Joining...' : 'Join'}
						</button>
					)}

					{activeTab === 'my' && (
						<button
							onClick={() => handleDeletePlan(plan)}
							disabled={isJoining === plan.id}
							className="rounded-xl border border-red-300 px-4 py-1 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
						>
							{isJoining === plan.id ? 'Deleting...' : 'Delete'}
						</button>
					)}

					{activeTab === 'joined' && (
						<button
							onClick={() => handleLeavePlan(plan.id)}
							disabled={isJoining === plan.id}
							className="rounded-xl border border-red-300 px-4 py-1 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
						>
							{isJoining === plan.id ? 'Leaving...' : 'Leave'}
						</button>
					)}
				</div>
			))}
		</div>
	);
}
