'use client';

import { createContext, useContext, useOptimistic, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import JoinWithCodeForm from './JoinWithCodeForm';
import PlansSkeleton from './PlansSkeleton';

type Tab = 'my' | 'joined' | 'join';

const LABELS: Record<Tab, string> = {
	my: 'My Plans',
	joined: 'Joined Plans',
	join: 'Plans to Join'
};

// Lets the pagination (and the code form) navigate with the same instant feedback
const NavigateContext = createContext<(href: string, tab?: Tab) => void>(
	() => {}
);

export function useDashboardNavigate() {
	return useContext(NavigateContext);
}

// Plain click on a link 
export function isPlainClick(e: React.MouseEvent) {
	return !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0);
}

export default function DashboardTabs({
	active,
	counts,
	children
}: {
	active: Tab;
	counts: Record<Tab, number>;
	children: React.ReactNode;
}) {
	const router = useRouter();
	const [isPending, startTransition] = useTransition();
	// The clicked tab is highlighted right away, before the server answers
	const [shownTab, setShownTab] = useOptimistic(active);

	function navigate(href: string, tab: Tab = shownTab) {
		startTransition(() => {
			setShownTab(tab);
			router.push(href, { scroll: false });
		});
	}

	return (
		<NavigateContext value={navigate}>
			<nav
				aria-label="Dashboard sections"
				className="flex gap-2 border-b border-gray-200"
			>
				{(Object.keys(LABELS) as Tab[]).map(tab => {
					const isActive = tab === shownTab;
					const href = tab === 'my' ? '/manage' : `/manage?tab=${tab}`;
					return (
						<Link
							key={tab}
							href={href}
							scroll={false}
							onClick={e => {
								if (!isPlainClick(e)) return;
								e.preventDefault();
								if (tab !== shownTab) navigate(href, tab);
							}}
							aria-current={isActive ? 'page' : undefined}
							className={
								'flex flex-1 items-center justify-center pb-2 text-center text-sm sm:text-base ' +
								(isActive
									? 'border-b-2 border-primary font-semibold text-text'
									: 'text-gray-500 hover:text-text')
							}
						>
							{LABELS[tab]} ({counts[tab]})
						</Link>
					);
				})}
			</nav>

			{shownTab === 'join' && <JoinWithCodeForm />}

			{/* While the new tab/page loads, show grey cards instead of the old list */}
			{isPending ? <PlansSkeleton /> : children}
		</NavigateContext>
	);
}