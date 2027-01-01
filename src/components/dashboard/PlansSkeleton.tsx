export default function PlansSkeleton({ count = 4 }: { count?: number }) {
	return (
		<div aria-busy="true" className="mt-4">
			<output className="sr-only">Loading plans…</output>
			{Array.from({ length: count }, (_, i) => (
				<div
					key={i}
					className="mt-2 rounded-2xl border border-[#DFF5E6] bg-white p-4"
				>
					<div className="h-4 w-1/2 animate-pulse rounded bg-primary/10" />
					<div className="mt-3 h-3 w-24 animate-pulse rounded bg-primary/10" />
					<div className="mt-2 h-3 w-40 animate-pulse rounded bg-primary/10" />
					<div className="mt-2 h-3 w-10 animate-pulse rounded bg-primary/10" />
				</div>
			))}
		</div>
	);
}