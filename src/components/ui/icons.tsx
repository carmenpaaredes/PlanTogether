// Small outline icons (decorative, hidden from screen readers)
import type { ReactNode } from 'react';

type IconProps = {
	className?: string;
};

function Icon({
	className = 'size-4',
	children
}: IconProps & { children: ReactNode }) {
	return (
		<svg
			aria-hidden="true"
			focusable="false"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
		>
			{children}
		</svg>
	);
}

export function UsersIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<circle cx="9" cy="8" r="3.5" />
			<path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
			<path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" />
		</Icon>
	);
}

export function LockIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<rect x="4" y="11" width="16" height="10" rx="2" />
			<path d="M8 11V7a4 4 0 0 1 8 0v4" />
		</Icon>
	);
}

export function KeyIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<circle cx="8" cy="15" r="4" />
			<path d="M11 12l9-9M17 6l3 3M15 8l2 2" />
		</Icon>
	);
}

export function ArrowRightIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M5 12h14M13 6l6 6-6 6" />
		</Icon>
	);
}

export function ListIcon(props: IconProps) {
	return (
		<Icon {...props}>
			<path d="M9 6h12M9 12h12M9 18h12" />
			<circle cx="4" cy="6" r="1" />
			<circle cx="4" cy="12" r="1" />
			<circle cx="4" cy="18" r="1" />
		</Icon>
	);
}
