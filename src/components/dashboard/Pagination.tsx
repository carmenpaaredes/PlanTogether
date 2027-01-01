'use client';

import Link from 'next/link';

import { isPlainClick, useDashboardNavigate } from './DashboardTabs';

function href(tab: string, page: number) {
	const params = new URLSearchParams();
	if (tab !== 'my') params.set('tab', tab);
	if (page > 1) params.set('page', String(page));
	const query = params.toString();
	return query ? `/manage?${query}` : '/manage';
}

const base =
	'flex min-w-9 items-center justify-center rounded-xl px-3 py-1.5 text-sm';
const disabled = `${base} cursor-not-allowed text-gray-300`;

function PageLink({
	tab,
	to,
	children
}: {
	tab: string;
	to: number;
	children: React.ReactNode;
}) {
	const navigate = useDashboardNavigate();
	const target = href(tab, to);
	return (
		<Link
			href={target}
			scroll={false}
			onClick={e => {
				if (!isPlainClick(e)) return;
				e.preventDefault();
				navigate(target);
			}}
			className={`${base} border border-gray-200 bg-white hover:border-secondary`}
		>
			{children}
		</Link>
	);
}

export default function Pagination({
	tab,
	page,
	totalPages
}: {
	tab: string;
	page: number;
	totalPages: number;
}) {
	if (totalPages <= 1) return null;

	return (
		<nav
			aria-label="Pagination"
			className="mt-6 flex flex-wrap items-center justify-center gap-2"
		>
			{page > 1 ? (
				<PageLink tab={tab} to={page - 1}>
					← Previous
				</PageLink>
			) : (
				<span className={disabled}>← Previous</span>
			)}

			{Array.from({ length: totalPages }, (_, i) => i + 1).map(n =>
				n === page ? (
					<span
						key={n}
						aria-current="page"
						className={`${base} bg-primary font-semibold text-white`}
					>
						{n}
					</span>
				) : (
					<PageLink key={n} tab={tab} to={n}>
						{n}
					</PageLink>
				)
			)}

			{page < totalPages ? (
				<PageLink tab={tab} to={page + 1}>
					Next →
				</PageLink>
			) : (
				<span className={disabled}>Next →</span>
			)}
		</nav>
	);
}