'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
	error,
	retry
}: {
	error: unknown;
	retry: () => void;
}) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<main className="flex flex-1 items-center justify-center px-6 py-12">
			<section className="w-full max-w-xl rounded-3xl border border-primary/10 bg-surface p-8 text-center shadow-sm sm:p-10">
				<p className="text-sm font-semibold uppercase tracking-wide text-secondary">
					Something went wrong
				</p>
				<h1 className="mt-3 font-display text-3xl font-extrabold text-text">
					This page couldn&apos;t load
				</h1>
				<p className="mt-4 leading-relaxed text-text/75">
					Please try again. If the problem continues, return home and try later.
				</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<button
						type="button"
						onClick={retry}
						className="rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:bg-secondary"
					>
						Try again
					</button>
					<Link
						href="/"
						className="rounded-full border border-primary px-6 py-3 font-semibold text-primary transition hover:bg-primary/5"
					>
						Return home
					</Link>
				</div>
			</section>
		</main>
	);
}
