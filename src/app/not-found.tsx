import Link from 'next/link';

export default function NotFound() {
	return (
		<main className="flex flex-1 items-center justify-center px-6 py-12">
			<section className="w-full max-w-xl rounded-3xl border border-primary/10 bg-surface p-8 text-center shadow-sm sm:p-10">
				<p className="text-sm font-semibold uppercase tracking-wide text-secondary">
					404
				</p>
				<h1 className="mt-3 font-display text-3xl font-extrabold text-text">
					Page not found
				</h1>
				<p className="mt-4 leading-relaxed text-text/75">
					The page you&apos;re looking for doesn&apos;t exist or may have moved.
				</p>
				<Link
					href="/"
					className="mt-8 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:bg-secondary"
				>
					Return home
				</Link>
			</section>
		</main>
	);
}
