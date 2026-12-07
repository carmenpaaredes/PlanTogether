import Link from 'next/link';
import type { Plan } from '@/lib/mock-plans';

interface PlanCardProps {
	plan: Plan;
}

export default function PlanCard({ plan }: PlanCardProps) {
	return (
		<Link
			href={`/${plan.id}`}
			className="block rounded-2xl border border-[#DFF5E6] bg-white p-4 hover:shadow-md"
		>
			<h3 className="font-semibold text-[#173C35]">{plan.title}</h3>
			<p className="text-sm text-gray-500">
				📅 {plan.startsAt.toLocaleDateString('en-GB', { timeZone: 'UTC' })}
			</p>
			<p className="text-sm text-gray-500">📍 {plan.location}</p>
			<p className="text-sm text-gray-500">👥 {plan.participantIds.length}</p>
			{plan.shareToken && (
				<p className="mt-1 text-sm font-semibold text-[#18584A]">
					🔑 Code: {plan.shareToken}
				</p>
			)}
		</Link>
	);
}
