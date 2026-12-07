import Link from 'next/link';

import HeroIllustration from '@/components/landing/HeroIllustration';
import { LogoMark } from '@/components/ui/Logo';
import {
	ArrowRightIcon,
	KeyIcon,
	ListIcon,
	LockIcon,
	UsersIcon
} from '@/components/ui/icons';

const features = [
	{
		icon: LockIcon,
		title: 'Public or private',
		description: 'Share a plan with everyone or keep it just for your group.'
	},
	{
		icon: KeyIcon,
		title: 'Invite with a code',
		description: 'Private plans get a unique code your friends can join with.'
	},
	{
		icon: ListIcon,
		title: 'Activity schedule',
		description: 'Add activities with times so everyone knows what is next.'
	},
	{
		icon: UsersIcon,
		title: "See who's coming",
		description: 'Every plan shows its participants and who organizes it.'
	}
];

const steps = [
	{
		title: 'Create a plan',
		description: 'Add the date, the place and your activities.'
	},
	{
		title: 'Invite friends',
		description: 'Share the code or let people join your public plan.'
	},
	{
		title: 'Enjoy together',
		description: 'Everyone sees the same plan, in one place.'
	}
];

export default function HomePage() {
	return (
		<>
			<main className="flex-1 bg-background text-text">
				{/* HERO */}
				<section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:gap-20">
					<div>
						<span className="inline-block rounded-full bg-[#DFF5E6] px-4 py-2 text-sm font-semibold text-primary">
							Make plans happen together
						</span>

						<h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
							Plan trips, activities and events{' '}
							<span className="text-secondary">together.</span>
						</h1>

						<p className="mt-6 max-w-lg text-lg leading-relaxed text-text/70">
							A simple way to organize plans with your friends. Create plans,
							invite people and enjoy every moment together.
						</p>

						<div className="mt-10 flex flex-col gap-3 sm:flex-row">
							<Link
								href="/register"
								className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition hover:bg-secondary"
							>
								Get started
								<ArrowRightIcon className="size-4" />
							</Link>

							<Link
								href="#how-it-works"
								className="inline-flex items-center justify-center rounded-full border border-primary/25 px-7 py-3.5 font-semibold text-primary transition hover:border-primary/50 hover:bg-[#DFF5E6]"
							>
								See how it works
							</Link>
						</div>
					</div>

					<HeroIllustration />
				</section>

				{/* FEATURES */}
				<section
					id="about"
					className="scroll-mt-6 border-t border-primary/10 bg-white px-6 py-20 md:py-24"
				>
					<div className="mx-auto max-w-7xl">
						<div className="max-w-2xl">
							<h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
								Everything you need to plan together
							</h2>
							<p className="mt-4 text-lg text-text/60">
								Less organizing stress, more moments together.
							</p>
						</div>

						<div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
							{features.map(feature => (
								<div
									key={feature.title}
									className="rounded-2xl border border-primary/10 p-6"
								>
									<span className="grid size-10 place-items-center rounded-xl bg-[#DFF5E6] text-primary">
										<feature.icon className="size-5" />
									</span>
									<h3 className="mt-5 font-semibold text-text">
										{feature.title}
									</h3>
									<p className="mt-2 text-sm leading-relaxed text-text/60">
										{feature.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* HOW IT WORKS */}
				<section id="how-it-works" className="scroll-mt-6 px-6 py-20 md:py-24">
					<div className="mx-auto max-w-7xl">
						<h2 className="text-center font-display text-3xl font-extrabold tracking-tight md:text-4xl">
							How it works
						</h2>

						<div className="relative mt-14">
							{/* Line connecting the steps (desktop only) */}
							<div
								aria-hidden="true"
								className="absolute left-[16.7%] right-[16.7%] top-6 hidden border-t-2 border-dashed border-secondary/40 md:block"
							/>

							<ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
								{steps.map((step, index) => (
									<li key={step.title} className="relative text-center">
										<span className="mx-auto grid size-12 place-items-center rounded-full bg-primary font-display text-lg font-extrabold text-white ring-8 ring-background">
											{index + 1}
										</span>
										<h3 className="mt-5 text-lg font-semibold text-text">
											{step.title}
										</h3>
										<p className="mx-auto mt-2 max-w-xs text-text/60">
											{step.description}
										</p>
									</li>
								))}
							</ol>
						</div>

						<div className="mt-14 text-center">
							<Link
								href="/register"
								className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white transition hover:bg-secondary"
							>
								Start planning
								<ArrowRightIcon className="size-4" />
							</Link>
						</div>
					</div>
				</section>
			</main>

			{/* FOOTER */}
			<footer className="border-t border-primary/10 bg-white px-6">
				<div className="mx-auto flex max-w-7xl flex-col items-center gap-4 py-8 text-sm text-text/60 md:flex-row md:justify-between">
					<span className="inline-flex items-center gap-2 font-semibold text-primary">
						<LogoMark className="size-6" />
						PlanTogether
					</span>
					<p>© 2026 PlanTogether · PV247, Masaryk University</p>
				</div>
			</footer>
		</>
	);
}
