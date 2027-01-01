import PlansSkeleton from '@/components/dashboard/PlansSkeleton';

// Shown while the dashboard loads for the first time
export default function Loading() {
	return (
		<main className="min-h-screen bg-background p-8 pb-28">
			<div className="mx-auto max-w-3xl">
				<div className="mt-8 h-9 w-56 animate-pulse rounded bg-primary/10" />
				<div className="mt-6 flex gap-2 border-b border-gray-200 pb-2">
					{[0, 1, 2].map(i => (
						<div
							key={i}
							className="mx-auto h-5 w-28 animate-pulse rounded bg-primary/10"
						/>
					))}
				</div>
				<PlansSkeleton />
			</div>
		</main>
	);
}