export default function Loading() {
	return (
		<main className="flex flex-1 items-center justify-center px-6 py-12">
			<section
				aria-busy="true"
				aria-label="Loading page"
				className="w-full max-w-3xl rounded-3xl border border-primary/10 bg-surface p-6 shadow-sm sm:p-10"
			>
				<output className="sr-only">Loading page...</output>
				<div className="h-4 w-28 animate-pulse rounded bg-primary/10" />
				<div className="mt-4 h-10 w-3/4 animate-pulse rounded bg-primary/10" />
				<div className="mt-3 h-4 w-full animate-pulse rounded bg-primary/10" />
				<div className="mt-2 h-4 w-5/6 animate-pulse rounded bg-primary/10" />
				<div className="mt-8 h-32 animate-pulse rounded-2xl bg-primary/10" />
			</section>
		</main>
	);
}
