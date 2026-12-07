import Link from 'next/link';

interface LogoProps {
	className?: string;
}

// The PlanTogether mark: a calendar with a route leading to a meeting point
export function LogoMark({ className = 'size-9' }: LogoProps) {
	return (
		<svg
			viewBox="0 0 40 40"
			className={className}
			aria-hidden="true"
			focusable="false"
		>
			<rect x="3" y="6" width="34" height="31" rx="9" fill="#18584A" />
			<rect x="11" y="2.5" width="4" height="8" rx="2" fill="#4CAF7A" />
			<rect x="25" y="2.5" width="4" height="8" rx="2" fill="#4CAF7A" />
			<path
				d="M11.5 29.5C16.5 29.5 15.5 21.5 20.5 22.5C24 23.2 24.5 27 28 25.5"
				fill="none"
				stroke="#DFF5E6"
				strokeWidth="2.2"
				strokeLinecap="round"
				strokeDasharray="0.1 3.6"
			/>
			<circle cx="11.5" cy="29.5" r="3" fill="#FFFFFF" />
			<path
				d="M28 25.6s-5.4-4.5-5.4-8.6a5.4 5.4 0 0 1 10.8 0c0 4.1-5.4 8.6-5.4 8.6z"
				fill="#4CAF7A"
			/>
			<circle cx="28" cy="17" r="2.1" fill="#FFFFFF" />
		</svg>
	);
}

export default function Logo({ className = '' }: LogoProps) {
	return (
		<Link href="/" className={`inline-flex items-center gap-2.5 ${className}`}>
			<LogoMark />
			<span className="font-display text-xl font-extrabold tracking-tight text-primary">
				Plan<span className="text-secondary">Together</span>
			</span>
		</Link>
	);
}
